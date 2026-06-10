"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Emoji } from "@/components/ui/emoji";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorBanner } from "@/components/ui/error-banner";
import { EvalPipeline } from "@/components/ui/illustrations";
import { LoadingSkeleton } from "@/components/ui/loading-skeleton";
import { EvalMetric, fetchEvalResults } from "@/lib/api";

const METRIC_EMOJIS: Record<string, string> = {
  "answer correctness": "🎯",
  "citation page accuracy": "📍",
  "citation accuracy": "📍",
  "hallucination flags": "👻",
  "risk classification": "⚠️",
  "average confidence": "📈"
};

const METRIC_ACCENTS: Record<string, string> = {
  "answer correctness": "border-moss/30 bg-gradient-to-br from-moss/10 to-sage/10",
  "citation page accuracy": "border-olive/30 bg-gradient-to-br from-olive/10 to-sage/10",
  "citation accuracy": "border-olive/30 bg-gradient-to-br from-olive/10 to-sage/10",
  "hallucination flags": "border-terracotta/30 bg-gradient-to-br from-coral/10 to-peach/10",
  "risk classification": "border-amber/30 bg-gradient-to-br from-amber/10 to-sunshine/10",
  "average confidence": "border-clay/30 bg-gradient-to-br from-clay/10 to-peach/10"
};

function getMetricEmoji(label: string): string {
  return METRIC_EMOJIS[label.toLowerCase()] ?? "📊";
}

function getMetricAccent(label: string): string {
  return METRIC_ACCENTS[label.toLowerCase()] ?? "border-line bg-paper";
}

export function EvalResults() {
  const [metrics, setMetrics] = useState<EvalMetric[]>([]);
  const [status, setStatus] = useState<"pending" | "ready">("pending");
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadResults() {
    setLoading(true);
    setError(null);
    try {
      const payload = await fetchEvalResults();
      setMetrics(payload.metrics);
      setStatus(payload.status);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load evaluation results");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadResults();
  }, []);

  if (isLoading) {
    return (
      <Card>
        <LoadingSkeleton rows={4} />
      </Card>
    );
  }

  if (error) {
    return <ErrorBanner message={error} onRetry={loadResults} />;
  }

  if (status === "pending" || !metrics.length) {
    return (
      <div className="grid gap-5">
        <EvalPipeline />
        <EmptyState
          emoji="🧪"
          title="No evaluation report yet"
          description="Run the Python harness after uploading sample documents and starting the backend. Results are written to evals/eval_results.md and surfaced here automatically."
          actionHref="/upload"
          actionLabel="Upload documents"
        />
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm text-ink/65">
          <Emoji symbol="📊" size="sm" decorative />
          Latest evaluation metrics
        </p>
        <Button variant="secondary" className="h-9 px-3" onClick={loadResults}>
          <RefreshCw className="h-4 w-4" />
          Refresh
        </Button>
      </div>

      <EvalPipeline />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <Card key={metric.label} padding="md" className={`border shadow-card ${getMetricAccent(metric.label)}`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-ink/60">{metric.label}</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-ink">{metric.value}</p>
              </div>
              <span className="rounded-full border border-line bg-white p-2.5 shadow-card">
                <Emoji symbol={getMetricEmoji(metric.label)} size="lg" decorative />
              </span>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
