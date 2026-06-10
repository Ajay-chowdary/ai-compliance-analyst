# Architecture

## System Overview

AI Compliance Analyst is split into a Next.js frontend and a FastAPI backend. The backend owns document ingestion, retrieval, agent workflow execution, persistence, and review routing. The frontend exposes the workflows as a compliance dashboard.

## Backend

```text
app/api        HTTP endpoints
app/agents     Agent workflow orchestration
app/rag        Extraction, chunking, embeddings, retrieval
app/services   Answer generation, citation verification, risk scoring
app/db         SQLAlchemy database models and session setup
app/schemas    Pydantic request and response models
```

## Database Schema

```text
documents
  id, filename, file_type, path, uploaded_at

document_chunks
  id, document_id, content, embedding, page_number, section_title, chunk_index, metadata

qa_results
  id, question, answer, risk_level, confidence, citations, recommended_action, status, created_at

human_reviews
  id, qa_result_id, status, reviewer_notes, edited_answer, created_at, reviewed_at
```

## Agent Workflow

The workflow is implemented in `backend/app/agents/workflow.py`.

```text
query_classifier
  Identifies whether the question is contract/compliance-specific.

document_retriever
  Embeds the user question and retrieves top matching chunks.

answer_generator
  Produces a structured answer with citations, confidence, risk, and recommended action.

citation_verifier
  Checks that cited quotes appear in the retrieved context.

risk_scorer
  Normalizes risk based on answer text and recommended action.

human_review_router
  Routes uncertain or unsupported answers to review.
```

## RAG Pipeline

Files are stored locally, then parsed by file type. Extracted text is chunked with overlap, embedded, and stored with document metadata. Retrieval ranks chunks by cosine similarity. In production, the JSON embedding fallback should be replaced by native pgvector queries.

## Human Review

Answers are routed to review if confidence is low or citation verification fails. Reviewers can approve, reject, or edit answers. Approved edits update the persisted answer.

## Evaluation

The eval harness calls the QA API and compares outputs against expected answer phrases, expected citation pages, and expected risk levels. Results are written to `evals/eval_results.md`.
