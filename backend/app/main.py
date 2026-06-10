from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import documents, evals, qa, reviews
from app.db.database import init_db


app = FastAPI(
    title="AI Compliance Analyst API",
    description="Agentic RAG platform for compliance Q&A, citation verification, and human review.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(documents.router, prefix="/api/documents", tags=["documents"])
app.include_router(qa.router, prefix="/api/qa", tags=["qa"])
app.include_router(reviews.router, prefix="/api/reviews", tags=["reviews"])
app.include_router(evals.router, prefix="/api/evals", tags=["evals"])


@app.on_event("startup")
def on_startup() -> None:
    init_db()


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
