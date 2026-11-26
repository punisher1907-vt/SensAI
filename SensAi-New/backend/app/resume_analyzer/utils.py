import io
import re
import PyPDF2

def read_pdf_text(file_bytes):
    try:
        reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
        return "".join(page.extract_text() or "" for page in reader.pages)
    except Exception:
        return ""

def has_email_and_phone(text):
    email_pattern = r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b"
    phone_pattern = r"\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}"
    return {
        "has_email": bool(re.search(email_pattern, text)),
        "has_phone": bool(re.search(phone_pattern, text))
    }
