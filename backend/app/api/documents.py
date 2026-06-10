from pathlib import Path

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.db.models import Document
from app.schemas.compliance import DocumentResponse
from app.services.ingestion import ingest_document


router = APIRouter()


@router.post("/upload", response_model=DocumentResponse)
async def upload_document(file: UploadFile = File(...), db: Session = Depends(get_db)) -> DocumentResponse:
    filename = file.filename or "document"
    content = await file.read()

    try:
        return ingest_document(filename, content, db)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Failed to process document: {exc}") from exc


@router.get("", response_model=list[DocumentResponse])
def list_documents(db: Session = Depends(get_db)) -> list[DocumentResponse]:
    documents = db.query(Document).order_by(Document.uploaded_at.desc()).all()
    return [
        DocumentResponse(
            id=document.id,
            filename=document.filename,
            file_type=document.file_type,
            chunks_created=len(document.chunks),
        )
        for document in documents
    ]
