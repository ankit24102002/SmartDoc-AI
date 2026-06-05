import fitz
from docx import Document as DocxDocument
from pathlib import Path


def parse_pdf(file_path: str) -> list[dict]:
    doc = fitz.open(file_path)
    pages = []
    for page_num, page in enumerate(doc):
        text = page.get_text()
        if text.strip():
            pages.append({
                "page": page_num + 1,
                "text": text.strip()
            })
    doc.close()
    return pages


def parse_docx(file_path: str) -> list[dict]:
    doc = DocxDocument(file_path)
    full_text = "\n".join(
        para.text for para in doc.paragraphs if para.text.strip()
    )
    return [{"page": 1, "text": full_text}]


def parse_txt(file_path: str) -> list[dict]:
    with open(file_path, "r", encoding="utf-8") as f:
        text = f.read()
    return [{"page": 1, "text": text}]


def parse_document(file_path: str) -> list[dict]:
    ext = Path(file_path).suffix.lower()
    handlers = {
        ".pdf": parse_pdf,
        ".docx": parse_docx,
        ".doc": parse_docx,
        ".txt": parse_txt,
    }
    if ext not in handlers:
        raise ValueError(f"Unsupported file type: {ext}")
    return handlers[ext](file_path)
