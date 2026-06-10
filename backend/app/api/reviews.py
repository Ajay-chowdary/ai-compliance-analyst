from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.db.models import HumanReview, QAResult, ReviewStatus
from app.schemas.compliance import ReviewResponse, ReviewUpdate


router = APIRouter()


def _to_response(review: HumanReview) -> ReviewResponse:
    result = review.qa_result
    return ReviewResponse(
        id=review.id,
        qa_result_id=result.id,
        question=result.question,
        answer=result.answer,
        risk_level=result.risk_level,
        confidence=result.confidence,
        citations=result.citations,
        recommended_action=result.recommended_action,
        status=review.status,
        reviewer_notes=review.reviewer_notes,
        edited_answer=review.edited_answer,
    )


@router.get("", response_model=list[ReviewResponse])
def list_reviews(db: Session = Depends(get_db)) -> list[ReviewResponse]:
    reviews = db.query(HumanReview).order_by(HumanReview.created_at.desc()).all()
    return [_to_response(review) for review in reviews]


@router.get("/{review_id}", response_model=ReviewResponse)
def get_review(review_id: str, db: Session = Depends(get_db)) -> ReviewResponse:
    review = db.get(HumanReview, review_id)
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    return _to_response(review)


@router.post("/{review_id}/approve", response_model=ReviewResponse)
def approve_review(review_id: str, payload: ReviewUpdate | None = None, db: Session = Depends(get_db)) -> ReviewResponse:
    return _complete_review(review_id, ReviewStatus.approved.value, payload or ReviewUpdate(), db)


@router.post("/{review_id}/reject", response_model=ReviewResponse)
def reject_review(review_id: str, payload: ReviewUpdate | None = None, db: Session = Depends(get_db)) -> ReviewResponse:
    return _complete_review(review_id, ReviewStatus.rejected.value, payload or ReviewUpdate(), db)


@router.post("/{review_id}/edit", response_model=ReviewResponse)
def edit_review(review_id: str, payload: ReviewUpdate, db: Session = Depends(get_db)) -> ReviewResponse:
    return _complete_review(review_id, ReviewStatus.approved.value, payload, db)


def _complete_review(review_id: str, status: str, payload: ReviewUpdate, db: Session) -> ReviewResponse:
    review = db.get(HumanReview, review_id)
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")

    review.status = status
    review.reviewer_notes = payload.reviewer_notes
    review.edited_answer = payload.edited_answer
    review.reviewed_at = datetime.utcnow()

    result = db.get(QAResult, review.qa_result_id)
    if result:
        result.status = status
        if payload.edited_answer:
            result.answer = payload.edited_answer

    db.commit()
    db.refresh(review)
    return _to_response(review)
