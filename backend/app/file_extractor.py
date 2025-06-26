import logging
from pathlib import Path
from typing import Optional

import PyPDF2
try:
    import docx
except ImportError:
    docx = None

try:
    import pandas as pd
except ImportError:
    pd = None

try:
    import pdfplumber
    import pytesseract
    from PIL import Image
    OCR_AVAILABLE = True
except ImportError:
    OCR_AVAILABLE = False

try:
    import textract
    TEXTRACT_AVAILABLE = True
except ImportError:
    textract = None
    TEXTRACT_AVAILABLE = False

logger = logging.getLogger(__name__)

class FileExtractor:
    """Extracts text from PDF, DOCX, XLSX, TXT, DOC, and images with OCR support."""
    def extract(self, file_path: str) -> Optional[str]:
        ext = Path(file_path).suffix.lower()
        if ext == '.pdf':
            return self.extract_pdf(file_path)
        elif ext == '.docx':
            return self.extract_docx(file_path)
        elif ext == '.doc':
            return self.extract_doc(file_path)
        elif ext == '.xlsx' or ext == '.xls':
            return self.extract_excel(file_path)
        elif ext == '.txt':
            return self.extract_txt(file_path)
        elif ext in ['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.tiff']:
            return self.extract_image(file_path)
        else:
            logger.warning(f"Unsupported file type: {ext}")
            return None

    def extract_pdf(self, file_path: str) -> Optional[str]:
        try:
            text = ""
            with open(file_path, 'rb') as file:
                pdf_reader = PyPDF2.PdfReader(file)
                for page in pdf_reader.pages:
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
            if text.strip():
                return text.strip()
            logger.warning("No text found in PDF and OCR is disabled for speed.")
            return None
        except Exception as e:
            logger.error(f"Error extracting PDF: {e}")
            return None

    def extract_docx(self, file_path: str) -> Optional[str]:
        if docx is None:
            logger.error("python-docx is not installed.")
            return None
        try:
            doc = docx.Document(file_path)
            text = "\n".join([para.text for para in doc.paragraphs])
            return text.strip() if text else None
        except Exception as e:
            logger.error(f"Error extracting DOCX: {e}")
            return None

    def extract_doc(self, file_path: str) -> Optional[str]:
        if not TEXTRACT_AVAILABLE:
            logger.error('textract is not installed. Cannot extract .doc files.')
            return None
        try:
            text = textract.process(file_path).decode('utf-8')
            return text.strip() if text else None
        except Exception as e:
            logger.error(f'Error extracting DOC: {e}')
            return None

    def extract_excel(self, file_path: str) -> Optional[str]:
        if pd is None:
            logger.error("pandas is not installed.")
            return None
        try:
            df = pd.read_excel(file_path)
            text = df.to_string()
            return text.strip() if text else None
        except Exception as e:
            logger.error(f"Error extracting Excel: {e}")
            return None

    def extract_txt(self, file_path: str) -> Optional[str]:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                text = f.read()
            return text.strip() if text else None
        except Exception as e:
            logger.error(f"Error extracting TXT: {e}")
            return None

    def extract_image(self, file_path: str) -> Optional[str]:
        if not OCR_AVAILABLE:
            logger.error("OCR is not available.")
            return None
        try:
            image = Image.open(file_path)
            text = pytesseract.image_to_string(image)
            return text.strip() if text else None
        except Exception as e:
            logger.error(f"Error extracting image: {e}")
            return None 