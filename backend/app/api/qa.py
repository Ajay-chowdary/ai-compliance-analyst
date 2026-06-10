from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.agents.workflow import ComplianceWorkflow
from app.db.database import get_db
from app.db.models import HumanReview, QAResult, ReviewStatus
from app.schemas.compliance import AskRequest, AskResponse


router = APIRouter()


@router.post("/ask", response_model=AskResponse)
def ask_question(payload: AskRequest, db: Session = Depends(get_db)) -> AskResponse:
    workflow = ComplianceWorkflow(db)
    state = workflow.run(payload.question, payload.document_ids)
    answer = state["answer"]
    needs_review = state["needs_review"]
    status = ReviewStatus.needs_review.value if needs_review else ReviewStatus.approved.value

    result = QAResult(
        question=payload.question,
        answer=answer.answer,
        risk_level=answer.risk_level,
        confidence=answer.confidence,
        citations=[citation.model_dump() for citation in answer.citations],
        recommended_action=answer.recommended_action,
        status=status,
    )
    db.add(result)
    db.flush()

    if needs_review:
        db.add(HumanReview(qa_result_id=result.id, status=ReviewStatus.pending.value))

    db.commit()
    db.refresh(result)

    return AskResponse(
        id=result.id,
        answer=result.answer,
        risk_level=result.risk_level,
        confidence=result.confidence,
        citations=answer.citations,
        recommended_action=result.recommended_action,
        status=status,
        needs_review=needs_review,
    )


@router.get("/{qa_result_id}", response_model=AskResponse)
def get_answer(qa_result_id: str, db: Session = Depends(get_db)) -> AskResponse:
    result = db.get(QAResult, qa_result_id)
    if not result:
        raise HTTPException(status_code=404, detail="Answer not found")

    return AskResponse(
        id=result.id,
        answer=result.answer,
        risk_level=result.risk_level,
        confidence=result.confidence,
        citations=result.citations,
        recommended_action=result.recommended_action,
        status=result.status,
        needs_review=result.status == ReviewStatus.needs_review.value,
    )
