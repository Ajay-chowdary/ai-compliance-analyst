from sqlalchemy.orm import Session

from app.db.models import DocumentChunk
from app.rag.embeddings import cosine_similarity, embed_text


def retrieve_chunks(db: Session, question: str, document_ids: list[str] | None = None, top_k: int = 6) -> list[DocumentChunk]:
    query_embedding = embed_text(question)
    query = db.query(DocumentChunk)
    if document_ids:
        query = query.filter(DocumentChunk.document_id.in_(document_ids))

    scored: list[tuple[float, DocumentChunk]] = []
    for chunk in query.all():
        score = cosine_similarity(query_embedding, chunk.embedding or [])
        scored.append((score, chunk))

    scored.sort(key=lambda item: item[0], reverse=True)
    return [chunk for _, chunk in scored[:top_k]]
