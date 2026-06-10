from app.db.models import DocumentChunk
from app.schemas.compliance import ComplianceAnswer


def verify_citations(answer: ComplianceAnswer, chunks: list[DocumentChunk]) -> bool:
    if not answer.citations:
        return False

    chunk_text_by_id = {chunk.id: chunk.content.lower() for chunk in chunks}
    all_context = " ".join(chunk.content.lower() for chunk in chunks)

    for citation in answer.citations:
        quote = citation.quote.strip().lower()
        if len(quote) < 12:
            return False
        if citation.chunk_id and citation.chunk_id in chunk_text_by_id:
            if quote[:80] not in chunk_text_by_id[citation.chunk_id]:
                return False
        elif quote[:80] not in all_context:
            return False

    return True
