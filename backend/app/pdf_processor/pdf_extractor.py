"""PDF text extraction module."""

import logging
from pathlib import Path
import PyPDF2

logger = logging.getLogger(__name__)

class PDFExtractor:
    """Extracts text from PDF files."""
    
    def __init__(self):
        """Initialize PDF extractor."""
        self.logger = logging.getLogger(__name__)
    
    def extract_text(self, pdf_path: str) -> str:
        """
        Extract text from a PDF file.
        
        Args:
            pdf_path: Path to the PDF file
            
        Returns:
            Extracted text as a string
        """
        try:
            text = ""
            with open(pdf_path, 'rb') as file:
                # Create PDF reader object
                pdf_reader = PyPDF2.PdfReader(file)
                
                # Extract text from each page
                for page in pdf_reader.pages:
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
            
            # Clean up the text
            text = text.strip()
            if not text:
                self.logger.warning(f"No text extracted from {pdf_path}")
                return ""
                
            return text
            
        except Exception as e:
            self.logger.error(f"Error extracting text from {pdf_path}: {e}")
            return ""