#!/usr/bin/env python3
"""Minimal local RAG CLI chatbot."""

import logging
from pathlib import Path
from rich.console import Console
from rich.panel import Panel
from rich.markdown import Markdown
from rich.prompt import Prompt
from rich.progress import Progress, SpinnerColumn, TextColumn
from embeddings.sentence_transformer import SentenceTransformerEmbedding
from vector_store.chromadb_store import ChromaDBStore
from llm.ollama_client import OllamaClient
from pdf_processor.pdf_extractor import PDFExtractor
from pdf_processor.text_chunker import TextChunker
import os

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
console = Console()

def print_welcome():
    console.print(Panel("""
    🤖 Local RAG Chatbot
    - Ollama (Llama 2) for local LLM
    - SentenceTransformer for embeddings
    - ChromaDB for vector storage
    Type 'quit' to exit, 'help' for commands
    """, title="Welcome", border_style="blue"))

def print_help():
    console.print(Panel("""
    Available commands:
    - help: Show this help message
    - quit: Exit the chatbot
    - clear: Clear the screen
    """, title="Help", border_style="green"))

def main():
    try:
        print_welcome()
        with Progress(SpinnerColumn(), TextColumn("[progress.description]{task.description}"), console=console) as progress:
            task = progress.add_task("Loading embedding model...", total=None)
            embedding_model = SentenceTransformerEmbedding()
            progress.update(task, completed=True)
            task = progress.add_task("Initializing vector store...", total=None)
            vector_store = ChromaDBStore(collection_name="local_docs", persist_directory=None)
            progress.update(task, completed=True)
            task = progress.add_task("Connecting to Ollama...", total=None)
            llm = OllamaClient(model=os.environ.get('OLLAMA_MODEL', 'phi'))
            progress.update(task, completed=True)
            task = progress.add_task("Setting up PDF processor...", total=None)
            pdf_extractor = PDFExtractor()
            text_chunker = TextChunker()
            progress.update(task, completed=True)
        pdf_dir = Path("data/pdfs")
        if pdf_dir.exists():
            console.print("\n[bold blue]Processing PDFs...[/bold blue]")
            for pdf_file in pdf_dir.glob("*.pdf"):
                try:
                    with Progress(SpinnerColumn(), TextColumn("[progress.description]{task.description}"), console=console) as progress:
                        task = progress.add_task(f"Processing {pdf_file.name}...", total=None)
                        text = pdf_extractor.extract_text(str(pdf_file))
                        if text == '[OCR dependencies missing: pdfplumber or pytesseract not installed]':
                            progress.update(task, completed=True)
                            console.print(f"[yellow]⚠[/yellow] OCR dependencies missing for {pdf_file.name}. Scanned PDFs will not be processed.")
                            continue
                        if not text.strip():
                            progress.update(task, completed=True)
                            console.print(f"[yellow]⚠[/yellow] No text extracted from {pdf_file.name}")
                            continue
                        chunks = text_chunker.chunk_document(
                            text,
                            document_id=pdf_file.stem,
                            document_name=pdf_file.name
                        )
                        if not chunks:
                            progress.update(task, completed=True)
                            console.print(f"[yellow]⚠[/yellow] No chunks created for {pdf_file.name}")
                            continue
                        documents = []
                        for i, chunk in enumerate(chunks):
                            embedding = embedding_model.embed_text(chunk.text)
                            doc = {
                                "id": chunk.chunk_id,
                                "text": chunk.text,
                                "embedding": embedding,
                                "metadata": {
                                    "source": chunk.document_name,
                                    "page": chunk.page_numbers[0] if chunk.page_numbers else 0,
                                    "chunk": i
                                }
                            }
                            documents.append(doc)
                        if documents:
                            vector_store.add_documents(documents)
                            progress.update(task, completed=True)
                            console.print(f"[green]✓[/green] Indexed {len(documents)} chunks from {pdf_file.name}")
                except Exception as e:
                    logger.error(f"Error processing {pdf_file}: {e}")
                    console.print(f"[red]✗[/red] Error processing {pdf_file.name}: {e}")
        else:
            console.print(f"[yellow]⚠[/yellow] PDF directory {pdf_dir} does not exist")
        console.print("\n[bold green]Local RAG system initialized successfully![/bold green]")
        while True:
            question = Prompt.ask("\n[bold blue]Ask a question[/bold blue]")
            if question.lower() == 'quit':
                console.print("[yellow]Goodbye! 👋[/yellow]")
                break
            elif question.lower() == 'help':
                print_help()
                continue
            elif question.lower() == 'clear':
                console.clear()
                print_welcome()
                continue
            try:
                with Progress(SpinnerColumn(), TextColumn("[progress.description]{task.description}"), console=console) as progress:
                    task = progress.add_task("Searching for relevant information...", total=None)
                    query_embedding = embedding_model.embed_text(question)
                    results = vector_store.search(query_embedding=query_embedding, k=3)
                    progress.update(task, completed=True)
                    context = "\n\n".join([doc["text"] for doc in results])
                    task = progress.add_task("Generating answer...", total=None)
                    messages = llm.create_rag_prompt(question, context)
                    response = llm.chat(messages)
                    progress.update(task, completed=True)
                console.print("\n[bold green]Answer:[/bold green]")
                console.print(Markdown(response.content))
                console.print("\n[bold blue]Sources:[/bold blue]")
                for doc in results:
                    console.print(f"- {doc['metadata']['source']} (chunk {doc['metadata']['chunk']})")
            except Exception as e:
                logger.error(f"Error processing question: {e}")
                console.print(f"[red]Error:[/red] {e}")
    except Exception as e:
        logger.error(f"Error initializing RAG system: {e}")
        console.print(f"[red]Fatal error:[/red] {e}")
        raise

if __name__ == "__main__":
    main() 