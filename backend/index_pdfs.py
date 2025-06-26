import sys
import os
import time
import traceback
from pathlib import Path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), 'src')))
from embeddings.sentence_transformer import SentenceTransformerEmbedding
from vector_store.chromadb_store import ChromaDBStore
from pdf_processor.pdf_extractor import PDFExtractor
from pdf_processor.text_chunker import TextChunker
from vector_store.base import Document

# Use a much smaller and faster model for testing
EMBED_MODEL = "all-MiniLM-L6-v2"
# print(f"[DEBUG] Using embedding model: {EMBED_MODEL}")

try:
    # print("[DEBUG] Initializing embedding model...")
    embedding_model = SentenceTransformerEmbedding(model_name=EMBED_MODEL)
    # print("[DEBUG] Embedding model initialized successfully")
except Exception as e:
    print(f"[ERROR] Failed to initialize embedding model: {str(e)}")
    print(traceback.format_exc())
    sys.exit(1)

try:
    # print("[DEBUG] Initializing vector store...")
    vector_store = ChromaDBStore(collection_name="local_docs", persist_directory="chroma_db")
    # print("[DEBUG] Vector store initialized successfully")
except Exception as e:
    print(f"[ERROR] Failed to initialize vector store: {str(e)}")
    print(traceback.format_exc())
    sys.exit(1)

pdf_extractor = PDFExtractor()
text_chunker = TextChunker()

pdf_dir = Path("data/pdfs")
if not pdf_dir.exists():
    print("No PDF directory found. Please create data/pdfs/ and add your files.")
    sys.exit(1)

pdf_files = list(pdf_dir.glob("*.pdf"))
if not pdf_files:
    print("No PDF files found in data/pdfs/.")
    sys.exit(1)

for pdf_file in pdf_files:
    try:
        print(f"\n[PROCESS] Extracting text from {pdf_file}...")
        t0 = time.time()
        text = pdf_extractor.extract_text(str(pdf_file))
        t1 = time.time()
        if not text or not text.strip():
            print(f"[FAIL] No text extracted from {pdf_file}. Skipping.")
            continue
        print(f"[PROCESS] Extraction done for {pdf_file} (length: {len(text)}) in {t1-t0:.2f}s")
        
        print(f"[PROCESS] Chunking text for {pdf_file}...")
        t2 = time.time()
        chunks = text_chunker.chunk_document(
            text,
            document_id=pdf_file.stem,
            document_name=pdf_file.name
        )
        t3 = time.time()
        if not chunks:
            print(f"[FAIL] No chunks created for {pdf_file}. Skipping.")
            continue
        print(f"[PROCESS] Chunking done for {pdf_file} (chunks: {len(chunks)}) in {t3-t2:.2f}s")
        
        chunk_texts = [chunk.text for chunk in chunks]
        # print(f"[DEBUG] Number of chunks to embed: {len(chunk_texts)}")
        
        # Only embed the first 5 chunks for testing
        if len(chunk_texts) > 5:
            # print("[DEBUG] Too many chunks, only embedding the first 5 for this test.")
            chunk_texts = chunk_texts[:5]
            chunks = chunks[:5]
        
        print(f"[PROCESS] Creating embeddings for {pdf_file} (batch mode)...")
        t4 = time.time()
        
        # print("[DEBUG] Starting batch embedding...")
        # print(f"[DEBUG] First chunk text sample: {chunk_texts[0][:100]}...")
        # print(f"[DEBUG] Batch size: 2")
        
        try:
            embeddings = embedding_model.embed_batch(chunk_texts, batch_size=2)
            # print("[DEBUG] Batch embedding complete.")
        except Exception as e:
            print(f"[ERROR] Embedding failed: {str(e)}")
            print(traceback.format_exc())
            continue
            
        t5 = time.time()
        # print(f"[DEBUG] Embedding time: {t5-t4:.2f}s")
        
        documents = []
        for i, (chunk, embedding) in enumerate(zip(chunks, embeddings)):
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
        
        print(f"[PROCESS] Embeddings done for {pdf_file} (embeddings: {len(documents)}) in {t5-t4:.2f}s")
        
        if not documents:
            print(f"[FAIL] No embeddings created for {pdf_file}. Skipping.")
            continue
            
        print(f"[PROCESS] Adding to vector store for {pdf_file}...")
        t6 = time.time()
        vector_store.add_documents(documents)
        t7 = time.time()
        print(f"[SUCCESS] Indexed {len(documents)} chunks from {pdf_file} in {t7-t6:.2f}s")
        
    except Exception as e:
        print(f"[ERROR] Failed to process {pdf_file}: {str(e)}")
        print(traceback.format_exc())
        continue

print("\n[SUMMARY] Indexing complete.")
try:
    store = ChromaDBStore(collection_name="local_docs", persist_directory="chroma_db")
    all_ids = store.collection.get()['ids']
    print(f"Total documents in ChromaDB: {len(all_ids)}")
except Exception as e:
    print(f"[ERROR] Failed to get final count: {str(e)}")
    print(traceback.format_exc()) 