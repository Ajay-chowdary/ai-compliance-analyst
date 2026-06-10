from typing import Literal

from pydantic import BaseModel, Field


RiskLevel = Literal["low", "medium", "high"]
ReviewStatusValue = Literal["approved", "rejected", "needs_review", "pending"]


class Citation(BaseModel):
    document: str
    page: int | None = None
    quote: str
    chunk_id: str | None = None


class ComplianceAnswer(BaseModel):
    answer: str
    risk_level: RiskLevel
    confidence: float = Field(ge=0, le=1)
    citations: list[Citation]
    recommended_action: str


class AskRequest(BaseModel):
    question: str = Field(min_length=3)
    document_ids: list[str] | None = None


class AskResponse(ComplianceAnswer):
    id: str
    status: ReviewStatusValue
    needs_review: bool


class DocumentResponse(BaseModel):
    id: str
    filename: str
    file_type: str
    chunks_created: int


class ReviewResponse(BaseModel):
    id: str
    qa_result_id: str
    question: str
    answer: str
    risk_level: str
    confidence: float
    citations: list[Citation]
    recommended_action: str
    status: str
    reviewer_notes: str | None = None
    edited_answer: str | None = None


class ReviewUpdate(BaseModel):
    reviewer_notes: str | None = None
    edited_answer: str | None = None
