"""Simple web interface for RAG chatbot."""

from flask import Flask, request, jsonify, abort, Response, stream_with_context
import os
from pathlib import Path
from embeddings.sentence_transformer import SentenceTransformerEmbedding
from vector_store.chromadb_store import ChromaDBStore
from llm.ollama_client import OllamaClient
from pdf_processor.pdf_extractor import PDFExtractor
from pdf_processor.text_chunker import TextChunker
from file_extractor import FileExtractor
import logging
import json
import threading
import time
import argparse
import concurrent.futures
import re
from vector_store.base import Document
from flask_cors import CORS
import requests
from typing import Optional

app = Flask(__name__)
CORS(app)
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize components
embedding_model = SentenceTransformerEmbedding()
vector_store = ChromaDBStore(collection_name="local_docs", persist_directory="chroma_db")
llm = OllamaClient(model=os.environ.get('OLLAMA_MODEL', 'llama2'))
pdf_extractor = PDFExtractor()
text_chunker = TextChunker()
file_extractor = FileExtractor()

processing_flag = False
processing_lock = threading.Lock()

MANIFEST_PATH = Path("data/processed_files.json")
RETRIEVAL_K = int(os.environ.get('RETRIEVAL_K', 3))

progress_state = {
    'total': 0,
    'processed': 0,
    'current': '',
    'done_files': [],
    'pending_files': []
}

def detect_entity_and_source(question: str) -> tuple[str, str]:
    """
    Detect if the question is about a specific person or document and return the entity and source.
    """
    question_lower = question.lower()
    
    # Check for specific person names
    if 'satyam jha' in question_lower or 'satyam' in question_lower:
        return 'Satyam Jha', 'About_Me_Satyam_Jha.pdf'
    elif 'guriya kumari' in question_lower or 'guriya' in question_lower:
        return 'Guriya Kumari', 'Guriya_Kumari.pdf'
    elif 'cod4251' in question_lower or 'course' in question_lower:
        return 'Course Content', 'COD4251 Satyam Jha.pdf'
    
    return None, None

def filter_chunks_by_entity(chunks, entity_name, allowed_source):
    """
    Filter chunks to only include those from the correct source and mentioning the entity.
    """
    filtered = []
    for chunk in chunks:
        # Check if chunk is from the allowed source
        if chunk.metadata.get('source') == allowed_source:
            # Check if chunk mentions the entity name
            if entity_name.lower() in chunk.text.lower():
                filtered.append(chunk)
    return filtered

def assess_context_quality(question: str, results) -> str:
    """
    Assess the quality and relevance of retrieved context.
    
    Returns:
        'excellent': Direct, specific answer available
        'good': Relevant information available, may be partial
        'weak': Some related information but not directly answering
        'irrelevant': Retrieved context doesn't seem relevant
        'no_relevant_info': No context retrieved
    """
    if not results:
        return 'no_relevant_info'
    
    # Extract key terms from question
    question_lower = question.lower()
    key_terms = [word for word in question_lower.split() if len(word) > 3]
    
    # Check relevance of each result
    relevant_chunks = 0
    total_chunks = len(results)
    
    for result in results:
        text_lower = result.text.lower()
        # Count how many key terms appear in the chunk
        term_matches = sum(1 for term in key_terms if term in text_lower)
        if term_matches >= len(key_terms) * 0.5:  # At least 50% of key terms match
            relevant_chunks += 1
    
    relevance_ratio = relevant_chunks / total_chunks if total_chunks > 0 else 0
    
    if relevance_ratio >= 0.8:
        return 'excellent'
    elif relevance_ratio >= 0.6:
        return 'good'
    elif relevance_ratio >= 0.3:
        return 'weak'
    else:
        return 'irrelevant'

def create_enhanced_system_prompt(context_quality: str, entity_name: str = None) -> str:
    """
    Create an enhanced system prompt based on context quality and entity filtering.
    """
    base_prompt = """You are an AI assistant that answers questions using ONLY the provided context. Follow these guidelines:

1. **Complete Answers**: If the context contains a complete answer, provide it directly and cite sources.

2. **Partial Answers**: If the context contains partial or related information, provide a summary of what is available and clearly state what is missing. For example: "Based on the available information, [partial answer]. However, the context doesn't include [missing information]."

3. **No Relevant Information**: If the context contains no relevant information, politely explain that you cannot answer and suggest what kind of information would be needed.

4. **Context Quality**: If the retrieved context seems irrelevant or too general, acknowledge this and ask for clarification or more specific questions.

5. **Source Attribution**: Always cite your sources using the format: "Sources: [filename] (chunk [number])"

6. **Natural Language**: Use natural, conversational language. Avoid repetitive phrases like "I cannot answer this question based on the available information."

7. **Helpful Suggestions**: When you cannot provide a complete answer, suggest how the user might rephrase their question or what additional information would be helpful.

Never use external knowledge or make assumptions beyond what is provided in the context."""

    # Add context quality specific instructions
    if context_quality == 'excellent':
        base_prompt += "\n\nCONTEXT QUALITY: EXCELLENT - The retrieved context appears highly relevant and should contain a complete answer. Provide a comprehensive response."
    elif context_quality == 'good':
        base_prompt += "\n\nCONTEXT QUALITY: GOOD - The retrieved context is relevant but may be partial. Provide what information is available and clearly indicate any gaps."
    elif context_quality == 'weak':
        base_prompt += "\n\nCONTEXT QUALITY: WEAK - The retrieved context has limited relevance. Acknowledge the limitations and suggest what additional information would be helpful."
    elif context_quality == 'irrelevant':
        base_prompt += "\n\nCONTEXT QUALITY: IRRELEVANT - The retrieved context doesn't seem to address the question. Politely explain this and ask for clarification or more specific questions."
    elif context_quality == 'no_relevant_info':
        base_prompt += "\n\nCONTEXT QUALITY: NO RELEVANT INFO - No relevant context was found. Explain that you cannot answer and suggest what kind of information would be needed."

    # Add entity-specific instructions
    if entity_name:
        base_prompt += f"\n\nENTITY FILTERING: Focus only on information about {entity_name}. If the context includes information about other people, ignore it and only use information specifically about {entity_name}."

    return base_prompt

def process_single_file(file_path, file_id):
    try:
        logging.info(f"[PROCESS] Extracting text from {file_path}...")
        text = file_extractor.extract(str(file_path))
        if text == '[OCR dependencies missing: pdfplumber or pytesseract not installed]':
            logging.warning(f"OCR dependencies missing for {file_path}")
            return {"status": "fail", "reason": "OCR dependencies missing: pdfplumber or pytesseract not installed"}
        logging.info(f"[PROCESS] Extraction done for {file_path} (length: {len(text) if text else 0})")
        if not text:
            logging.warning(f"No text extracted from {file_path}")
            return {"status": "fail", "reason": "No text extracted"}
        logging.info(f"[PROCESS] Chunking text for {file_path}...")
        chunks = text_chunker.chunk_document(
            text,
            document_id=Path(file_path).stem,
            document_name=Path(file_path).name
        )
        logging.info(f"[PROCESS] Chunking done for {file_path} (chunks: {len(chunks)})")
        if not chunks:
            logging.warning(f"No chunks created from {file_path}")
            return {"status": "fail", "reason": "No chunks created"}
        logging.info(f"[PROCESS] Creating embeddings for {file_path}...")
        documents = []
        for i, chunk in enumerate(chunks):
            embedding = embedding_model.embed_text(chunk.text)
            doc = Document(
                id=chunk.chunk_id,
                text=chunk.text,
                embedding=embedding,
                metadata={
                    "source": chunk.document_name,
                    "chunk": i,
                    "start_char": chunk.start_char,
                    "end_char": chunk.end_char
                }
            )
            documents.append(doc)
        logging.info(f"[PROCESS] Embeddings done for {file_path} (embeddings: {len(documents)})")
        if not documents:
            logging.warning(f"No embeddings created for {file_path}")
            return {"status": "fail", "reason": "No embeddings created"}
        logging.info(f"[PROCESS] Adding to vector store for {file_path}...")
        vector_store.add_documents(documents)
        logging.info(f"[PROCESS] Successfully processed {file_path}")
        return {"status": "success"}
    except Exception as e:
        logging.error(f"[PROCESS] Exception in processing {file_path}: {e}")
        return {"status": "fail", "reason": str(e)}

def process_new_documents():
    global processing_flag, progress_state
    with processing_lock:
        processing_flag = True
    try:
        pdf_dir = Path("data/pdfs")
        if not pdf_dir.exists():
            logging.info("No PDF directory found, creating one...")
            pdf_dir.mkdir(parents=True, exist_ok=True)
            with processing_lock:
                processing_flag = False
            progress_state = {'total': 0, 'processed': 0, 'current': '', 'done_files': [], 'pending_files': []}
            return

        if MANIFEST_PATH.exists():
            with open(MANIFEST_PATH, "r") as f:
                processed = json.load(f)
        else:
            processed = {}

        pdf_files = list(pdf_dir.glob("*.*"))
        with processing_lock:
            progress_state['total'] = len(pdf_files)
            progress_state['processed'] = 0
            progress_state['done_files'] = []
            progress_state['pending_files'] = [f.name for f in pdf_files]
            progress_state['current'] = ''

        if not pdf_files:
            logging.info("No files found in data/pdfs directory")
            with processing_lock:
                processing_flag = False
            progress_state = {'total': 0, 'processed': 0, 'current': '', 'done_files': [], 'pending_files': []}
            return

        updated = False
        results = {}

        if len(pdf_files) == 1:
            pdf_file = pdf_files[0]
            stat = pdf_file.stat()
            file_id = f"{pdf_file.name}:{stat.st_size}:{int(stat.st_mtime)}"
            result = process_single_file(str(pdf_file), file_id)
            with processing_lock:
                progress_state['processed'] += 1
                progress_state['done_files'].append(pdf_file.name)
                if pdf_file.name in progress_state['pending_files']:
                    progress_state['pending_files'].remove(pdf_file.name)
            if result['status'] == 'success':
                processed[pdf_file.name] = file_id
                updated = True
            else:
                processed[pdf_file.name] = file_id + ':failed'
                logging.warning(f"File {pdf_file.name} failed: {result.get('reason')}")
        else:
            with concurrent.futures.ProcessPoolExecutor(max_workers=2) as executor:
                future_to_file = {}
                for pdf_file in pdf_files:
                    stat = pdf_file.stat()
                    file_id = f"{pdf_file.name}:{stat.st_size}:{int(stat.st_mtime)}"
                    if processed.get(pdf_file.name) == file_id:
                        logging.info(f"Skipping already processed {pdf_file.name}")
                        with processing_lock:
                            progress_state['processed'] += 1
                            progress_state['done_files'].append(pdf_file.name)
                            progress_state['pending_files'].remove(pdf_file.name)
                        continue
                    with processing_lock:
                        progress_state['current'] = pdf_file.name
                    future = executor.submit(process_single_file, str(pdf_file), file_id)
                    future_to_file[future] = (pdf_file, file_id)

                for future in concurrent.futures.as_completed(future_to_file, timeout=120):
                    pdf_file, file_id = future_to_file[future]
                    try:
                        result = future.result(timeout=60)
                        if result['status'] == 'success':
                            processed[pdf_file.name] = file_id
                            updated = True
                        else:
                            processed[pdf_file.name] = file_id + ':failed'
                            logging.warning(f"File {pdf_file.name} failed: {result.get('reason')}")
                    except Exception as e:
                        processed[pdf_file.name] = file_id + ':timeout'
                        logging.error(f"File {pdf_file.name} timed out or crashed: {e}")
                    with processing_lock:
                        progress_state['processed'] += 1
                        progress_state['done_files'].append(pdf_file.name)
                        if pdf_file.name in progress_state['pending_files']:
                            progress_state['pending_files'].remove(pdf_file.name)

            with processing_lock:
                progress_state['current'] = ''

            if updated:
                MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)
                with open(MANIFEST_PATH, "w") as f:
                    json.dump(processed, f)
                logging.info("Manifest file updated.")

    except Exception as e:
        logging.error(f"Error in process_new_documents: {str(e)}")
    finally:
        with processing_lock:
            processing_flag = False
        progress_state['current'] = ''

def process_new_documents_async():
    thread = threading.Thread(target=process_new_documents, daemon=True)
    thread.start()

@app.route('/')
def root():
    return jsonify({'message': 'BotShield API is running'})

@app.route('/chat', methods=['POST'])
def chat():
    """Handle chat messages."""
    data = request.json
    question = data.get('question', '')
    # Check if indexing is still in progress
    if progress_state['total'] > 0 and progress_state['processed'] < progress_state['total']:
        percent = int((progress_state['processed'] / progress_state['total']) * 100)
        return jsonify({
            'answer': f"Document indexing is in progress: {percent}% complete. You can continue to ask questions, but some documents may not be available yet.",
            'in_progress': True,
            'progress': percent
        })
    try:
        logger.info(f"Received question: {question}")
        if not question:
            logger.warning("No question provided in request.")
            return jsonify({'error': 'No question provided'}), 400
        
        # Profile embedding
        t0 = time.time()
        query_embedding = embedding_model.embed_text(question)
        t1 = time.time()
        logger.info(f"Embedding time: {t1-t0:.2f}s")
        logger.info(f"Query embedding shape: {query_embedding.shape if hasattr(query_embedding, 'shape') else type(query_embedding)}")
        
        # Profile retrieval
        t2 = time.time()
        results = vector_store.search(query_embedding=query_embedding, k=RETRIEVAL_K * 2)  # Get more results for filtering
        t3 = time.time()
        logger.info(f"Retrieval time: {t3-t2:.2f}s, {len(results)} results.")
        
        # Apply entity-aware filtering if needed
        entity_name, allowed_source = detect_entity_and_source(question)
        if entity_name and allowed_source:
            logger.info(f"Applying entity filtering for '{entity_name}' from '{allowed_source}'")
            original_count = len(results)
            results = filter_chunks_by_entity(results, entity_name, allowed_source)
            logger.info(f"Filtered from {original_count} to {len(results)} results")
            
            if not results:
                return jsonify({
                    'answer': f"I cannot find specific information about {entity_name} in the available documents. Please make sure the relevant document is uploaded and processed.",
                    'sources': [],
                    'context_quality': 'no_relevant_info'
                })
        
        # Limit to original k if we have more results after filtering
        if len(results) > RETRIEVAL_K:
            results = results[:RETRIEVAL_K]
        
        # Assess context quality
        context_quality = assess_context_quality(question, results)
        
        # Prepare context
        context = "\n\n".join([doc.text for doc in results])
        logger.info(f"Context length: {len(context)}")
        logger.info(f"Context quality: {context_quality}")
        logger.info(f"Context sent to LLM: {context[:500]}{'...' if len(context) > 500 else ''}")
        
        # Create system prompt based on context quality and entity
        system_prompt = create_enhanced_system_prompt(context_quality, entity_name)
        
        # Profile LLM
        t4 = time.time()
        messages = llm.create_rag_prompt(question, context, system_prompt=system_prompt)
        logger.info(f"LLM prompt: {messages}")
        response = llm.chat(messages)
        t5 = time.time()
        logger.info(f"LLM response time: {t5-t4:.2f}s")
        logger.info(f"LLM response: {getattr(response, 'content', response)}")
        
        # Prepare sources
        sources = [
            {
                'source': doc.metadata.get('source', ''),
                'chunk': doc.metadata.get('chunk', '')
            }
            for doc in results
        ]
        
        return jsonify({
            'answer': getattr(response, 'content', str(response)),
            'sources': sources,
            'context_quality': context_quality,
            'context_length': len(context)
        })
    except Exception as e:
        logger.error(f"Error processing chat: {e}", exc_info=True)
        return jsonify({'error': str(e)}), 500

@app.route('/upload', methods=['POST'])
def upload_file():
    """Handle file uploads."""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        # Save file
        pdf_dir = Path("data/pdfs")
        pdf_dir.mkdir(parents=True, exist_ok=True)
        file_path = pdf_dir / file.filename
        # Ensure unique filename
        if file_path.exists():
            stem = file_path.stem
            suffix = file_path.suffix
            import datetime
            timestamp = datetime.datetime.now().strftime('%Y%m%d%H%M%S')
            file_path = pdf_dir / f"{stem}_{timestamp}{suffix}"
        file.save(file_path)
        # Check for OCR dependencies if PDF
        if file.filename.lower().endswith('.pdf'):
            try:
                import pdfplumber
                import pytesseract
                from PIL import Image
            except ImportError:
                return jsonify({'warning': 'pdfplumber or pytesseract not installed. OCR for scanned PDFs will not work.'}), 200
        # Process the new document
        process_new_documents_async()
        return jsonify({'message': 'File uploaded and processed successfully', 'filename': file_path.name})
    except Exception as e:
        logger.error(f"Error uploading file: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/delete_file', methods=['DELETE'])
def delete_file():
    """Delete a file and its indexed data."""
    try:
        # Try to get filename from query parameters first, then JSON body
        filename = request.args.get('file_name') or (request.json and request.json.get('filename'))
        if not filename:
            return jsonify({'error': 'No filename provided'}), 400
        
        # Remove file from filesystem
        file_path = Path("data/pdfs") / filename
        if file_path.exists():
            file_path.unlink()
            logger.info(f"Deleted file: {filename}")
        
        # Remove from processed files manifest
        if MANIFEST_PATH.exists():
            with open(MANIFEST_PATH, 'r') as f:
                processed = json.load(f)
            if filename in processed:
                del processed[filename]
                with open(MANIFEST_PATH, 'w') as f:
                    json.dump(processed, f)
                logger.info(f"Removed {filename} from manifest")
        
        # Remove from vector store (this would require implementing delete in ChromaDBStore)
        try:
            # Note: This would need to be implemented in the ChromaDBStore class
            # vector_store.delete_documents_by_source(filename)
            logger.info(f"Note: Vector store deletion not yet implemented for {filename}")
        except Exception as e:
            logger.warning(f"Could not delete from vector store: {e}")
        
        # Update progress state
        with processing_lock:
            if filename in progress_state['done_files']:
                progress_state['done_files'].remove(filename)
            if filename in progress_state['pending_files']:
                progress_state['pending_files'].remove(filename)
        
        return jsonify({'message': f'File {filename} deleted successfully'})
    except Exception as e:
        logger.error(f"Error deleting file: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/status')
def status():
    with processing_lock:
        status = 'processing' if processing_flag else 'idle'
    return jsonify({'status': status})

def is_valid_file(filename):
    # Ignore hidden/system files
    return not filename.startswith('.') and filename.lower() != 'thumbs.db'

@app.route('/progress')
def progress():
    logger.info("[API] /progress called")
    try:
        pdf_dir = Path("data/pdfs")
        files = [f.name for f in pdf_dir.iterdir() if f.is_file() and is_valid_file(f.name)]
        done_files = []
        pending_files = []
        failed_files = []
        if MANIFEST_PATH.exists():
            with open(MANIFEST_PATH, "r") as f:
                processed = json.load(f)
            for fname in files:
                val = processed.get(fname)
                if val and isinstance(val, str) and (':failed' in val or ':timeout' in val):
                    reason = 'timeout' if ':timeout' in val else 'failed'
                    failed_files.append({'file': fname, 'reason': reason})
                elif fname in processed and not (isinstance(val, str) and (':failed' in val or ':timeout' in val)):
                    done_files.append(fname)
                else:
                    pending_files.append(fname)
        else:
            pending_files = files

        total = len(files)
        processed_count = len(done_files)
        current = pending_files[0] if pending_files else ''
        return jsonify({
            'total': total,
            'processed': processed_count,
            'current': current,
            'done_files': done_files,
            'pending_files': pending_files,
            'failed_files': failed_files
        })
    except Exception as e:
        logger.error(f"[API] /progress error: {e}")
        return jsonify({'total': 0, 'processed': 0, 'current': '', 'done_files': [], 'pending_files': [], 'failed_files': []})

@app.route('/list_files')
def list_files():
    pdf_dir = Path("data/pdfs")
    files = []
    if pdf_dir.exists():
        for f in pdf_dir.iterdir():
            if f.is_file() and is_valid_file(f.name):
                stat = f.stat()
                files.append({
                    'name': f.name,
                    'size': stat.st_size,
                    'type': f.suffix.lower(),
                    'uploadedAt': time.strftime('%Y-%m-%dT%H:%M:%S', time.localtime(stat.st_mtime))
                })
    return jsonify(files)

@app.route('/failed_files')
def failed_files():
    logger.info("[API] /failed_files called")
    failed = []
    try:
        if MANIFEST_PATH.exists():
            with open(MANIFEST_PATH, 'r') as f:
                try:
                    processed = json.load(f)
                except Exception as e:
                    logger.error(f"[API] /failed_files manifest load error: {e}")
                    processed = {}
            for fname, val in processed.items():
                if isinstance(val, str) and (':failed' in val or ':timeout' in val):
                    reason = 'timeout' if ':timeout' in val else 'failed'
                    failed.append({'file': fname, 'reason': reason})
        return jsonify({'failed_files': failed})
    except Exception as e:
        logger.error(f"[API] /failed_files error: {e}")
        return jsonify({'failed_files': []})

@app.errorhandler(Exception)
def handle_exception(e):
    logger.error(f"Flask error: {e}")
    return jsonify({'error': str(e)}), 500

@app.route('/health')
def health():
    return jsonify({'status': 'ok'})

@app.route('/stream_chat', methods=['POST'])
def stream_chat():
    try:
        question = request.json.get('question', '')
        logger.info(f"[SSE] Received question: {question}")
        if not question:
            return Response('data: {"error": "No question provided"}\n\n', mimetype='text/event-stream')
        query_embedding = embedding_model.embed_text(question)
        results = vector_store.search(query_embedding=query_embedding, k=RETRIEVAL_K)
        context = "\n\n".join([doc.text for doc in results])
        messages = llm.create_rag_prompt(
            question, context,
            system_prompt="You are a helpful assistant that answers questions based ONLY on the provided context. If the answer is not in the context, say 'I cannot answer this question based on the available information.' Do not use any external knowledge or make assumptions beyond what is provided in the context."
        )
        def generate():
            # Stream LLM response chunk by chunk
            for chunk in llm.stream_chat(messages):
                yield f'data: {{"answer": "{chunk.replace(chr(10), " ").replace(chr(13), " ")}"}}\n\n'
        return Response(stream_with_context(generate()), mimetype='text/event-stream')
    except Exception as e:
        logger.error(f"Error in stream_chat: {e}", exc_info=True)
        return Response(f'data: {{"error": "{str(e)}"}}\n\n', mimetype='text/event-stream')

# --- Helper: Extract Google Drive file ID from link ---
def extract_drive_file_id(link: str) -> Optional[str]:
    match = re.search(r'/d/([\w-]{25,})', link) or re.search(r'id=([\w-]{25,})', link)
    return match.group(1) if match else None

@app.route('/import_public_drive', methods=['POST'])
def import_public_drive():
    """
    Import a file from a public Google Drive link. No OAuth required.
    """
    data = request.json
    link = data.get('link')
    if not link:
        return jsonify({'error': 'No link provided'}), 400

    file_id = extract_drive_file_id(link)
    if not file_id:
        return jsonify({'error': 'Invalid Google Drive link'}), 400

    public_url = f'https://drive.google.com/uc?export=download&id={file_id}'
    try:
        r = requests.get(public_url, stream=True, timeout=10)
        if r.status_code == 200 and 'text/html' not in r.headers.get('Content-Type', ''):
            # Try to get filename from headers
            content_disp = r.headers.get('Content-Disposition', '')
            match = re.search(r'filename="?([^";]+)"?', content_disp)
            file_name = match.group(1) if match else f'{file_id}.file'
            pdf_dir = Path('data/pdfs')
            pdf_dir.mkdir(parents=True, exist_ok=True)
            file_path = pdf_dir / file_name
            with open(file_path, 'wb') as f:
                for chunk in r.iter_content(chunk_size=8192):
                    f.write(chunk)
            # Optionally trigger processing here
            if 'process_new_documents_async' in globals():
                process_new_documents_async()
            return jsonify({'message': 'File imported', 'filename': file_name})
        else:
            return jsonify({'error': 'File not found or not public'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    # Argument parser for port
    parser = argparse.ArgumentParser(description='Run the RAG web app.')
    parser.add_argument('--port', type=int, default=int(os.environ.get('PORT', 5005)), help='Port to run the server on.')
    args = parser.parse_args()
    port = args.port

    # Ensure all directories exist
    Path("data/pdfs").mkdir(parents=True, exist_ok=True)
    Path("src/templates").mkdir(parents=True, exist_ok=True)
    print(f"\n[INFO] Starting RAG Web App on port {port}...")
    print("[INFO] Open http://localhost:{} in your browser.".format(port))
    print("[INFO] Health check: http://localhost:{}/health".format(port))
    print("[INFO] Backend ready for integration with frontend dev server.")
    # Process any existing documents on startup (async)
    process_new_documents_async()
    app.run(host='0.0.0.0', port=port, debug=False) 