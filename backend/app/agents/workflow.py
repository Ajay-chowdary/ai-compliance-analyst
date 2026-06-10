from typing import TypedDict

try:
    from langgraph.graph import END, StateGraph
except Exception:  # pragma: no cover - keeps local setup usable before installing deps
    END = "END"
    StateGraph = None

from sqlalchemy.orm import Session

from app.core import get_settings
from app.db.models import DocumentChunk
from app.rag.retriever import retrieve_chunks
from app.schemas.compliance import ComplianceAnswer
from app.services.answering import generate_answer
from app.services.citation_verifier import verify_citations
from app.services.risk import normalize_risk


class ComplianceState(TypedDict, total=False):
    question: str
    document_ids: list[str] | None
    query_type: str
    retrieved_chunks: list[DocumentChunk]
    answer: ComplianceAnswer
    citations_valid: bool
    needs_review: bool


class ComplianceWorkflow:
    def __init__(self, db: Session):
        self.db = db
        self.settings = get_settings()

    def run(self, question: str, document_ids: list[str] | None = None) -> ComplianceState:
        state: ComplianceState = {"question": question, "document_ids": document_ids}
        state = self.query_classifier(state)
        state = self.document_retriever(state)
        state = self.answer_generator(state)
        state = self.citation_verifier(state)
        state = self.risk_scorer(state)
        state = self.human_review_router(state)
        return state

    def query_classifier(self, state: ComplianceState) -> ComplianceState:
        question = state["question"].lower()
        if any(term in question for term in ["contract", "liability", "breach", "retention", "vendor"]):
            state["query_type"] = "contract_compliance"
        else:
            state["query_type"] = "general_compliance"
        return state

    def document_retriever(self, state: ComplianceState) -> ComplianceState:
        state["retrieved_chunks"] = retrieve_chunks(self.db, state["question"], state.get("document_ids"))
        return state

    def answer_generator(self, state: ComplianceState) -> ComplianceState:
        state["answer"] = generate_answer(state["question"], state["retrieved_chunks"])
        return state

    def citation_verifier(self, state: ComplianceState) -> ComplianceState:
        state["citations_valid"] = verify_citations(state["answer"], state["retrieved_chunks"])
        return state

    def risk_scorer(self, state: ComplianceState) -> ComplianceState:
        state["answer"] = normalize_risk(state["answer"])
        return state

    def human_review_router(self, state: ComplianceState) -> ComplianceState:
        answer = state["answer"]
        state["needs_review"] = (
            answer.confidence < self.settings.review_confidence_threshold or not state.get("citations_valid", False)
        )
        return state
