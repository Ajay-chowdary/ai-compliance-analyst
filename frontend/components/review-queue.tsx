"use client";

import { useEffect, useState } from "react";
import { Check, ClipboardList, RefreshCw, Save, X } from "lucide-react";
import { CitationViewer } from "@/components/citation-viewer";
import { ConfidenceMeter } from "@/components/confidence-meter";
import { RiskBadge } from "@/components/risk-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Emoji } from "@/components/ui/emoji";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorBanner } from "@/components/ui/error-banner";
import { ReviewAssistant } from "@/components/ui/illustrations";
import { ReviewListSkeleton } from "@/components/ui/loading-skeleton";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  approveReview,
  editReview,
  listReviews,
  rejectReview,
  ReviewItem
} from "@/lib/api";

type ReviewDraft = {
  reviewer_notes: string;
  edited_answer: string;
};

export function ReviewQueue() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [drafts, setDrafts] = useState<Record<string, ReviewDraft>>({});
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeAction, setActiveAction] = useState<string | null>(null);

  async function loadReviews() {
    setLoading(true);
    setError(null);
    try {
      const items = await listReviews();
      setReviews(items);
      setDrafts(
        Object.fromEntries(
          items.map((review) => [
            review.id,
            {
              reviewer_notes: review.reviewer_notes ?? "",
              edited_answer: review.edited_answer ?? review.answer
            }
          ])
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load reviews");
    } finally {
      setLoading(false);
    }
  }

  async function runAction(reviewId: string, action: "approve" | "reject" | "edit") {
    const draft = drafts[reviewId];
    const payload = {
      reviewer_notes: draft?.reviewer_notes || null,
      edited_answer: draft?.edited_answer || null
    };

    setActiveAction(`${reviewId}:${action}`);
    setError(null);

    try {
      if (action === "approve") await approveReview(reviewId, payload);
      if (action === "reject") await rejectReview(reviewId, payload);
      if (action === "edit") await editReview(reviewId, payload);
      await loadReviews();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Review action failed");
    } finally {
      setActiveAction(null);
    }
  }

  function updateDraft(reviewId: string, field: keyof ReviewDraft, value: string) {
    setDrafts((current) => ({
      ...current,
      [reviewId]: {
        reviewer_notes: current[reviewId]?.reviewer_notes ?? "",
        edited_answer: current[reviewId]?.edited_answer ?? "",
        [field]: value
      }
    }));
  }

  useEffect(() => {
    loadReviews();
  }, []);

  if (isLoading) return <ReviewListSkeleton />;
  if (error && !reviews.length) return <ErrorBanner message={error} onRetry={loadReviews} />;

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-gradient-to-r from-clay/10 to-peach/10 px-4 py-3 shadow-card">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-clay" aria-hidden="true" />
          <p className="text-sm font-medium text-ink/70">
            <Emoji symbol="📋" size="sm" decorative /> {reviews.length} compliance case
            {reviews.length === 1 ? "" : "s"} in queue
          </p>
        </div>
        <Button variant="secondary" className="h-9 px-3" onClick={loadReviews} isLoading={isLoading}>
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      {error ? <ErrorBanner message={error} onRetry={loadReviews} /> : null}

      {!reviews.length ? (
        <EmptyState
          emoji="👀"
          illustration={<ReviewAssistant className="h-28 w-28" />}
          title="Review queue is clear"
          description="Answers routed for human review will appear here when confidence is low or citations fail verification."
          actionHref="/ask"
          actionLabel="Ask a question"
        />
      ) : (
        reviews.map((review) => {
          const draft = drafts[review.id] ?? { reviewer_notes: "", edited_answer: review.answer };
          const isPending = review.status === "pending" || review.status === "needs_review";

          return (
            <Card key={review.id} className="border-l-4 border-l-clay bg-gradient-to-br from-white to-sand/20">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-olive">
                    <Emoji symbol="📁" size="sm" decorative />
                    Compliance case
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-6">{review.question}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <RiskBadge level={review.risk_level} />
                    <StatusBadge status={review.status} />
                  </div>
                </div>
                <ConfidenceMeter value={review.confidence} />
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold" htmlFor={`edited-${review.id}`}>
                    <Emoji symbol="✏️" size="sm" decorative />
                    Reviewed answer
                  </label>
                  <textarea
                    id={`edited-${review.id}`}
                    className="focus-ring min-h-28 w-full rounded-lg border border-line bg-paper p-3 text-sm leading-6"
                    value={draft.edited_answer}
                    disabled={!isPending}
                    onChange={(event) => updateDraft(review.id, "edited_answer", event.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold" htmlFor={`notes-${review.id}`}>
                    <Emoji symbol="📝" size="sm" decorative />
                    Reviewer notes
                  </label>
                  <textarea
                    id={`notes-${review.id}`}
                    className="focus-ring min-h-28 w-full rounded-lg border border-line bg-paper p-3 text-sm leading-6"
                    value={draft.reviewer_notes}
                    disabled={!isPending}
                    onChange={(event) => updateDraft(review.id, "reviewer_notes", event.target.value)}
                    placeholder="Optional rationale for approval, rejection, or edits."
                  />
                </div>
              </div>

              <div className="mt-4">
                <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <Emoji symbol="📎" size="sm" decorative />
                  Supporting evidence
                </h3>
                <CitationViewer citations={review.citations} />
              </div>

              {isPending ? (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  <Button
                    variant="success"
                    className="h-9 px-3"
                    isLoading={activeAction === `${review.id}:approve`}
                    onClick={() => runAction(review.id, "approve")}
                  >
                    <Check className="h-4 w-4" />
                    <span className="hidden sm:inline">✅ Approve</span>
                    <span className="sm:hidden">Approve</span>
                  </Button>
                  <Button
                    variant="secondary"
                    className="h-9 px-3"
                    isLoading={activeAction === `${review.id}:edit`}
                    onClick={() => runAction(review.id, "edit")}
                  >
                    <Save className="h-4 w-4" />
                    <span className="hidden sm:inline">💾 Save edit</span>
                    <span className="sm:hidden">Save</span>
                  </Button>
                  <Button
                    variant="danger"
                    className="h-9 px-3"
                    isLoading={activeAction === `${review.id}:reject`}
                    onClick={() => runAction(review.id, "reject")}
                  >
                    <X className="h-4 w-4" />
                    <span className="hidden sm:inline">❌ Reject</span>
                    <span className="sm:hidden">Reject</span>
                  </Button>
                </div>
              ) : null}
            </Card>
          );
        })
      )}
    </div>
  );
}

export { ReviewQueue as ReviewTable };
