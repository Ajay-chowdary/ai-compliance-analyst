from pathlib import Path

from sqlalchemy.orm import Session

from app.core import get_settings
from app.db.models import Document, DocumentChunk
from app.rag.chunker import chunk_documents
from app.rag.embeddings import embed_text
from app.rag.loader import extract_text
from app.schemas.compliance import DocumentResponse

SUPPORTED_SUFFIXES = {".pdf", ".docx", ".txt", ".md", ".markdown"}


def validate_suffix(filename: str) -> str:
    suffix = Path(filename).suffix.lower()
    if suffix not in SUPPORTED_SUFFIXES:
        raise ValueError(f"Unsupported file type: {suffix}")
    return suffix


def ingest_document(filename: str, content: bytes, db: Session) -> DocumentResponse:
    settings = get_settings()
    suffix = validate_suffix(filename)

    upload_dir = Path(settings.upload_dir)
    upload_dir.mkdir(parents=True, exist_ok=True)
    safe_name = Path(filename).name
    path = upload_dir / safe_name
    path.write_bytes(content)

    document = Document(filename=safe_name, file_type=suffix.lstrip("."), path=str(path))
    db.add(document)
    db.flush()

    parts = extract_text(str(path))
    chunks = chunk_documents(parts)
    for chunk in chunks:
        db.add(
            DocumentChunk(
                document_id=document.id,
                content=chunk.content,
                embedding=embed_text(chunk.content),
                page_number=chunk.page_number,
                section_title=chunk.section_title,
                chunk_index=chunk.chunk_index,
                chunk_metadata={"source": safe_name},
            )
        )

    db.commit()
    db.refresh(document)

    return DocumentResponse(
        id=document.id,
        filename=document.filename,
        file_type=document.file_type,
        chunks_created=len(chunks),
    )
