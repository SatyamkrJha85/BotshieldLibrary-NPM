"""Text chunking module for RAG pipeline."""

import re
from typing import List, Dict, Optional, Any
from dataclasses import dataclass

@dataclass
class TextChunk:
    """A chunk of text with metadata."""
    text: str
    chunk_id: str
    document_id: str
    document_name: str
    page_numbers: List[int]
    start_char: int
    end_char: int
    metadata: Dict[str, Any]

class TextChunker:
    """Handles text chunking with various strategies."""
    
    def __init__(
        self,
        chunk_size: int = 200,
        chunk_overlap: int = 50
    ):
        """
        Initialize text chunker.
        
        Args:
            chunk_size: Maximum size of each chunk
            chunk_overlap: Number of overlapping characters between chunks
        """
        self.chunk_size = chunk_size
        self.chunk_overlap = chunk_overlap
    
    def chunk_document(
        self,
        text: str,
        document_id: str,
        document_name: str
    ) -> List[TextChunk]:
        """
        Chunk a document into smaller pieces.
        
        Args:
            text: Full document text
            document_id: Unique document identifier
            document_name: Document file name
            
        Returns:
            List of TextChunk objects
        """
        if not text:
            return []
            
        chunks = []
        start = 0
        
        print(f"[DEBUG] chunk_size: {self.chunk_size}, chunk_overlap: {self.chunk_overlap}, text_length: {len(text)}")
        while start < len(text):
            end = min(start + self.chunk_size, len(text))
            print(f"[DEBUG] Loop: start={start}, end={end}")
            chunk_text = text[start:end]
            
            # Create chunk with metadata
            chunk = TextChunk(
                text=chunk_text,
                chunk_id=f"{document_id}_chunk_{len(chunks)}",
                document_id=document_id,
                document_name=document_name,
                page_numbers=[0],  # We don't track pages in this simple version
                start_char=start,
                end_char=end,
                metadata={
                    "start": start,
                    "end": end,
                    "length": len(chunk_text)
                }
            )
            chunks.append(chunk)
            
            # Move start position, accounting for overlap
            if end == len(text):
                break
            start = end - self.chunk_overlap
        
        return chunks


def main():
    """Test text chunking."""
    sample_text = """
    # Introduction to Machine Learning
    
    Machine learning is a subset of artificial intelligence that enables 
    systems to learn and improve from experience without being explicitly 
    programmed.
    
    ## Types of Machine Learning
    
    There are three main types of machine learning:
    
    1. Supervised Learning
    2. Unsupervised Learning
    3. Reinforcement Learning
    
    ### Supervised Learning
    
    In supervised learning, the algorithm learns from labeled training data.
    """
    
    # Test different chunking methods
    chunker = TextChunker(chunk_size=100, chunk_overlap=20)
    
    chunks = chunker.chunk_document(
        sample_text,
        document_id="test_doc",
        document_name="test.pdf"
    )
    
    print(f"Created {len(chunks)} chunks")
    for chunk in chunks:
        print(f"\nChunk {chunk.chunk_id}:")
        print(f"Text: {chunk.text[:50]}...")
        print(f"Length: {len(chunk.text)}")


if __name__ == "__main__":
    main()