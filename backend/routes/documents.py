import shutil
from pathlib import Path

from fastapi import APIRouter, HTTPException, UploadFile, File

from ingestion.parser import parse_document
from ingestion.chunker import chunk_pages
from embeddings.vectorstore import store_chunks, delete_document, list_documents

router = APIRouter(prefix="/api/documents", tags=["documents"])

UPLOADS_DIR = Path("./uploads")
ALLOWED_EXTENSIONS = {".pdf", ".docx", ".doc", ".txt"}


@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    ext = Path(file.filename).suffix.lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type '{ext}'. Allowed: {', '.join(ALLOWED_EXTENSIONS)}"
        )

    UPLOADS_DIR.mkdir(exist_ok=True)
    file_path = UPLOADS_DIR / file.filename

    with open(file_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    pages = parse_document(str(file_path))
    chunks = chunk_pages(pages, doc_name=file.filename)
    stored = store_chunks(chunks)

    return {
        "filename": file.filename,
        "pages_parsed": len(pages),
        "chunks_stored": stored,
        "status": "ready",
    }


@router.get("/")
async def get_documents():
    docs = list_documents()
    return {"documents": docs}


@router.delete("/{doc_name}")
async def remove_document(doc_name: str):
    removed = delete_document(doc_name)
    file_path = UPLOADS_DIR / doc_name
    if file_path.exists():
        file_path.unlink()
    return {"removed_chunks": removed, "status": "deleted"}
