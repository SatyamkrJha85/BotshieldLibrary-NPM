import time
import os
import logging
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler
from pdf_processor.pdf_extractor import PDFExtractor
from pdf_processor.text_chunker import TextChunker
from embeddings.sentence_transformer import SentenceTransformerEmbedding
from vector_store.chromadb_store import ChromaDBStore
from vector_store.base import Document

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class PDFHandler(FileSystemEventHandler):
    def __init__(self):
        self.embedding_model = SentenceTransformerEmbedding()
        self.vector_store = ChromaDBStore()
        self.pdf_extractor = PDFExtractor()
        self.text_chunker = TextChunker()
        self.processed_files = set()

    def process_file(self, file_path):
        if file_path in self.processed_files:
            return
        try:
            logger.info(f"Processing new file: {file_path}")
            # Extract text from PDF
            text = self.pdf_extractor.extract_text(file_path)
            if not text:
                logger.warning(f"No text extracted from {file_path}")
                return
            # Chunk the text (provide document_id and document_name)
            document_id = os.path.splitext(os.path.basename(file_path))[0]
            document_name = os.path.basename(file_path)
            chunks = self.text_chunker.chunk_document(text, document_id=document_id, document_name=document_name)
            if not chunks:
                logger.warning(f"No chunks created for {file_path}")
                return
            # Create embeddings for each chunk
            documents = []
            for i, chunk in enumerate(chunks):
                embedding = self.embedding_model.embed_text(chunk.text)
                doc = Document(
                    id=chunk.chunk_id,
                    text=chunk.text,
                    embedding=embedding,
                    metadata={
                        'source': document_name,
                        'chunk': i,
                        'start_char': chunk.start_char,
                        'end_char': chunk.end_char
                    }
                )
                documents.append(doc)
            if documents:
                self.vector_store.add_documents(documents)
                logger.info(f"Successfully processed {file_path}")
            else:
                logger.warning(f"No documents to add for {file_path}")
            self.processed_files.add(file_path)
        except Exception as e:
            logger.error(f"Error processing {file_path}: {str(e)}")

    def on_created(self, event):
        if not event.is_directory and event.src_path.endswith('.pdf'):
            self.process_file(event.src_path)

def start_file_watcher():
    event_handler = PDFHandler()
    observer = Observer()
    observer.schedule(event_handler, path='data/pdfs', recursive=False)
    observer.start()
    
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        observer.stop()
    observer.join()

if __name__ == "__main__":
    start_file_watcher() 