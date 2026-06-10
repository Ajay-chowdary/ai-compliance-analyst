# AI Compliance Analyst

Agentic RAG platform for analyzing contracts, policies, and compliance documents with structured answers, citation verification, confidence scoring, and human-in-the-loop review.

Built as an AI Engineer portfolio project demonstrating production-minded full-stack and LLM system design.

## Overview

Compliance teams need answers grounded in source documents, not plausible guesses. This project treats reliability as a first-class feature by combining:

- Document ingestion and retrieval-augmented generation (RAG)
- Structured JSON outputs with citations and risk levels
- Citation verification and confidence thresholds
- Human review routing for uncertain answers
- A lightweight evaluation harness for quality measurement

Users upload PDF, DOCX, TXT, or Markdown files, ask compliance questions, inspect evidence-backed answers, and resolve low-confidence responses through a review queue.

## Features

- Document upload for PDF, DOCX, TXT, and Markdown
- Text extraction, chunking, embeddings, and metadata storage
- Scoped or global document retrieval for Q&A
- Structured answers with confidence, risk level, and recommended action
- Six-step agent pipeline: classify, retrieve, generate, verify, score, route
- Human review dashboard with approve, reject, and edited-answer flows
- Evaluation harness for correctness, citation accuracy, hallucination flags, and risk classification
- Colorful Next.js dashboard with upload, ask, reviews, and evals pages
- Docker Compose setup with FastAPI, Next.js, PostgreSQL, and pgvector
- GitHub Actions CI for backend import checks and frontend typechecking

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS |
| Backend | FastAPI, Pydantic, SQLAlchemy |
| AI | OpenAI API, multi-step agent pipeline, RAG |
| Database | PostgreSQL + pgvector (Docker), SQLite fallback (local dev) |
| DevOps | Docker Compose, GitHub Actions |

## Project Structure

```text
.
├── backend/              FastAPI app, RAG pipeline, agent workflow, APIs
│   ├── app/api/          documents, qa, reviews, evals endpoints
│   ├── app/agents/       compliance workflow orchestration
│   ├── app/rag/          extraction, chunking, embeddings, retrieval
│   ├── app/services/     ingestion, answering, citation verification, risk
│   └── storage/uploads/  local document storage (gitignored contents)
├── frontend/             Next.js dashboard UI
├── evals/                Python evaluation harness and test cases
├── docs/                 Architecture notes, demo script, screenshots
├── docker-compose.yml
└── README.md
```

## Architecture

```text
┌──────────────┐     REST API      ┌─────────────────────────────────────┐
│  Next.js UI  │ ────────────────► │  FastAPI backend                    │
│  /upload     │                   │  /api/documents | /api/qa | /reviews│
│  /ask        │                   │  /api/evals                         │
│  /reviews    │                   └──────────────┬──────────────────────┘
│  /evals      │                                  │
└──────────────┘                                  ▼
                              ┌───────────────────────────────────────┐
                              │  ComplianceWorkflow (6-step pipeline) │
                              └───────────────────────────────────────┘
                                  │           │            │
                    ┌─────────────┘           │            └──────────────┐
                    ▼                         ▼                           ▼
              RAG ingestion            LLM + verification          PostgreSQL / SQLite
              chunk + embed            risk + review routing       documents, chunks, QA
```

See also:

- [docs/architecture.md](docs/architecture.md)
- [docs/demo_script.md](docs/demo_script.md)

## Agent Workflow

Implemented in `backend/app/agents/workflow.py` as a sequential six-step pipeline:

```text
User Question
  -> query_classifier        (contract/compliance intent)
  -> document_retriever      (embedding similarity search)
  -> answer_generator        (structured answer + citations)
  -> citation_verifier       (quote grounding check)
  -> risk_scorer             (risk level normalization)
  -> human_review_router     (confidence + citation routing)
  -> Final Answer or Review Queue
```

Review routing triggers when:

- Confidence is below `REVIEW_CONFIDENCE_THRESHOLD`
- Citations are missing
- Citations do not match retrieved source chunks

## RAG Pipeline

```text
Upload file
  -> Extract text (PDF / DOCX / TXT / MD)
  -> Split into chunks (overlap-aware)
  -> Embed chunks (OpenAI or local fallback)
  -> Store chunk metadata in database
  -> Retrieve top chunks for a question
  -> Generate structured answer
  -> Verify citations against retrieved context
```

Without an OpenAI API key, the backend uses a deterministic local embedding fallback so the project can be explored offline.

## Human Review Workflow

Low-confidence or weakly cited answers are persisted to a human review queue.

Reviewers can:

- Approve an answer as-is
- Reject an answer
- Save an edited answer with optional reviewer notes

Frontend: `/reviews`  
API:

- `GET /api/reviews`
- `POST /api/reviews/{id}/approve`
- `POST /api/reviews/{id}/reject`
- `POST /api/reviews/{id}/edit`

## Evaluation System

The `evals/` folder contains curated test cases and a runner:

```bash
# Backend must be running; upload documents referenced by test cases first
python evals/run_evals.py
```

Metrics include:

- Answer correctness (expected phrase matching)
- Citation page accuracy
- Hallucination flags
- Risk classification
- Average confidence

Results are written to `evals/eval_results.md` and surfaced in the frontend via `GET /api/evals/latest`.

## How to Run Locally

### Prerequisites

- Docker Desktop (recommended), or
- Python 3.12+ and Node.js 20+

OpenAI API key is optional; local embedding fallback works without it.

### Option 1: Docker Compose

```bash
cp .env.example .env
# Optional: set OPENAI_API_KEY in .env
docker compose up --build
```

Open:

- Frontend: http://localhost:3000
- Backend docs: http://localhost:8000/docs

Services:

| Service | Port | Notes |
| --- | --- | --- |
| postgres | 5432 | pgvector-enabled Postgres |
| backend | 8000 | FastAPI + ingestion + RAG |
| frontend | 3000 | Next.js dev server in container |

### Option 2: Local development (no Docker)

Terminal 1 — backend:

```bash
cd backend
python3.12 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp ../.env.example .env
# For local dev without Postgres:
# DATABASE_URL=sqlite:///./compliance_ai.db
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Terminal 2 — frontend:

```bash
cd frontend
npm install
NEXT_PUBLIC_API_URL=http://localhost:8000 npm run dev
```

### Verify builds

```bash
# Frontend
cd frontend && npm run lint && npm run build

# Backend
cd backend && python -c "from app.main import app; print(app.title)"
```

## Environment Variables

Copy `.env.example` to `.env` at the project root (and optionally `backend/.env` for backend-only runs).

```env
OPENAI_API_KEY=
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/compliance_ai
NEXT_PUBLIC_API_URL=http://localhost:8000
MODEL_NAME=gpt-4.1-mini
EMBEDDING_MODEL=text-embedding-3-small
REVIEW_CONFIDENCE_THRESHOLD=0.75
UPLOAD_DIR=storage/uploads
```

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | OpenAI embeddings and answer generation (optional) |
| `DATABASE_URL` | Postgres (Docker/default) or SQLite for local dev |
| `NEXT_PUBLIC_API_URL` | Frontend API base URL |
| `MODEL_NAME` | Chat model for answer generation |
| `EMBEDDING_MODEL` | Embedding model when API key is set |
| `REVIEW_CONFIDENCE_THRESHOLD` | Route answers below this confidence to review |
| `UPLOAD_DIR` | Local path for uploaded documents |

Notes:

- Use `DATABASE_URL=sqlite:///./compliance_ai.db` when running the backend without Postgres.
- Docker Compose overrides `DATABASE_URL` for the backend service to use the `postgres` container.

## API Overview

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | Health check |
| POST | `/api/documents/upload` | Upload and ingest a document |
| GET | `/api/documents` | List uploaded documents |
| POST | `/api/qa/ask` | Ask a compliance question |
| GET | `/api/qa/{id}` | Fetch a stored answer |
| GET | `/api/reviews` | List human review items |
| POST | `/api/reviews/{id}/approve` | Approve a review |
| POST | `/api/reviews/{id}/reject` | Reject a review |
| POST | `/api/reviews/{id}/edit` | Save an edited answer |
| GET | `/api/evals/latest` | Read latest eval report metrics |

Interactive docs: http://localhost:8000/docs

## Demo Flow

1. Start the stack (Docker or local backend + frontend)
2. Upload a contract or policy on `/upload`
3. Ask a compliance question on `/ask`
4. Inspect citations, confidence, risk level, and review routing
5. Resolve uncertain answers on `/reviews`
6. Run `python evals/run_evals.py` and view metrics on `/evals`

Example questions:

- Does this vendor contract mention data retention, breach notification, and liability limits?
- What is the breach notification period?
- Does the contract mention HIPAA?
- Are liability limits complete?
- What clauses should legal review before approval?

## Screenshots

Screenshot placeholders live in [docs/screenshots/](docs/screenshots/). Add captures after running locally:

- `home-dashboard.png` — Home overview
- `upload-page.png` — Upload and ingestion pipeline
- `ask-page.png` — Q&A with citations and confidence
- `reviews-page.png` — Human review queue
- `evals-page.png` — Evaluation metrics

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs on push/PR to `main`:

- Backend: install requirements and import FastAPI app
- Frontend: `npm install` and `npx tsc --noEmit`

## Future Improvements

- Native pgvector similarity queries instead of Python-side fallback scoring
- Reranking layer for retrieved chunks
- Background ingestion jobs
- Authentication and role-based review permissions
- S3-compatible document storage
- Production Next.js build in Docker (currently `npm run dev` in container)
- Postgres healthchecks and startup ordering in Docker Compose
- More robust LLM-as-judge evaluation
- Deployment manifests for Render, Railway, Fly.io, and Vercel
