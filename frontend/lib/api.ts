export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export type Citation = {
  document: string;
  page: number | null;
  quote: string;
  chunk_id?: string | null;
};

export type RiskLevel = "low" | "medium" | "high";

export type AskResponse = {
  id: string;
  answer: string;
  risk_level: RiskLevel;
  confidence: number;
  citations: Citation[];
  recommended_action: string;
  status: string;
  needs_review: boolean;
};

export type DocumentItem = {
  id: string;
  filename: string;
  file_type: string;
  chunks_created: number;
};

export type ReviewItem = {
  id: string;
  qa_result_id: string;
  question: string;
  answer: string;
  risk_level: string;
  confidence: number;
  citations: Citation[];
  recommended_action: string;
  status: string;
  reviewer_notes?: string | null;
  edited_answer?: string | null;
};

export type ReviewUpdatePayload = {
  reviewer_notes?: string | null;
  edited_answer?: string | null;
};

export type EvalMetric = {
  label: string;
  value: string;
};

export type EvalResultsResponse = {
  status: "pending" | "ready";
  metrics: EvalMetric[];
  raw?: string | null;
};

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status?: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function parseErrorMessage(raw: string, status: number): string {
  try {
    const payload = JSON.parse(raw) as { detail?: string | { msg?: string }[] };
    if (typeof payload.detail === "string") return payload.detail;
    if (Array.isArray(payload.detail)) {
      return payload.detail.map((item) => item.msg ?? "Validation error").join(", ");
    }
  } catch {
    // Fall through to raw text.
  }
  return raw.trim() || `Request failed with status ${status}`;
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers:
      init?.body instanceof FormData
        ? init.headers
        : { "Content-Type": "application/json", ...init?.headers }
  });

  if (!response.ok) {
    const message = await response.text();
    throw new ApiError(parseErrorMessage(message, response.status), response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export async function checkHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/health`, { cache: "no-store" });
    return response.ok;
  } catch {
    return false;
  }
}

export function listDocuments(): Promise<DocumentItem[]> {
  return apiFetch<DocumentItem[]>("/api/documents");
}

export async function uploadDocument(file: File): Promise<DocumentItem> {
  const body = new FormData();
  body.append("file", file);
  return apiFetch<DocumentItem>("/api/documents/upload", { method: "POST", body });
}

export function askQuestion(question: string, documentIds?: string[]): Promise<AskResponse> {
  return apiFetch<AskResponse>("/api/qa/ask", {
    method: "POST",
    body: JSON.stringify({
      question,
      document_ids: documentIds?.length ? documentIds : undefined
    })
  });
}

export function listReviews(): Promise<ReviewItem[]> {
  return apiFetch<ReviewItem[]>("/api/reviews");
}

export function approveReview(id: string, payload: ReviewUpdatePayload = {}): Promise<ReviewItem> {
  return apiFetch<ReviewItem>(`/api/reviews/${id}/approve`, {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function rejectReview(id: string, payload: ReviewUpdatePayload = {}): Promise<ReviewItem> {
  return apiFetch<ReviewItem>(`/api/reviews/${id}/reject`, {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function editReview(id: string, payload: ReviewUpdatePayload): Promise<ReviewItem> {
  return apiFetch<ReviewItem>(`/api/reviews/${id}/edit`, {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function fetchEvalResults(): Promise<EvalResultsResponse> {
  return apiFetch<EvalResultsResponse>("/api/evals/latest");
}
