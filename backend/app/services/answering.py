import json

from openai import OpenAI

from app.core import get_settings
from app.db.models import DocumentChunk
from app.schemas.compliance import Citation, ComplianceAnswer


def generate_answer(question: str, chunks: list[DocumentChunk]) -> ComplianceAnswer:
    settings = get_settings()
    if settings.openai_api_key:
        return _generate_with_openai(question, chunks)
    return _generate_local_answer(question, chunks)


def _generate_with_openai(question: str, chunks: list[DocumentChunk]) -> ComplianceAnswer:
    settings = get_settings()
    client = OpenAI(api_key=settings.openai_api_key)
    context = _format_context(chunks)
    schema = ComplianceAnswer.model_json_schema()
    response = client.responses.create(
        model=settings.model_name,
        input=[
            {
                "role": "system",
                "content": (
                    "You are an AI compliance analyst. Answer only from the supplied context. "
                    "Return concise, grounded compliance analysis with citations."
                ),
            },
            {"role": "user", "content": f"Question: {question}\n\nContext:\n{context}"},
        ],
        text={
            "format": {
                "type": "json_schema",
                "name": "compliance_answer",
                "schema": schema,
                "strict": True,
            }
        },
    )
    return ComplianceAnswer.model_validate_json(response.output_text)


def _generate_local_answer(question: str, chunks: list[DocumentChunk]) -> ComplianceAnswer:
    citations = [
        Citation(
            document=chunk.document.filename,
            page=chunk.page_number,
            quote=chunk.content[:240],
            chunk_id=chunk.id,
        )
        for chunk in chunks[:3]
    ]
    lower_context = " ".join(chunk.content.lower() for chunk in chunks)
    risk = "low"
    action = "No immediate escalation required; keep the answer attached to source citations."

    if any(term in lower_context for term in ["breach", "liability", "indemnification", "termination", "hipaa"]):
        risk = "medium"
        action = "Review the cited clauses before approval."
    if any(term in lower_context for term in ["unlimited liability", "no breach notification", "missing", "penalty"]):
        risk = "high"
        action = "Send to legal or compliance review before approval."

    confidence = 0.68 if not citations else min(0.86, 0.55 + len(citations) * 0.1)
    answer = (
        "Based on the retrieved document context, the answer requires review of the cited clauses. "
        "The most relevant evidence is included below."
    )
    if "not mentioned" in question.lower() or not chunks:
        answer = "The uploaded context does not provide enough evidence to confirm this item."
        confidence = 0.45

    return ComplianceAnswer(
        answer=answer,
        risk_level=risk,
        confidence=confidence,
        citations=citations,
        recommended_action=action,
    )


def _format_context(chunks: list[DocumentChunk]) -> str:
    blocks = []
    for chunk in chunks:
        blocks.append(
            json.dumps(
                {
                    "chunk_id": chunk.id,
                    "document": chunk.document.filename,
                    "page": chunk.page_number,
                    "section": chunk.section_title,
                    "content": chunk.content,
                }
            )
        )
    return "\n".join(blocks)
