"use client";

import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { AnswerCard } from "@/components/answer-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Emoji } from "@/components/ui/emoji";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorBanner } from "@/components/ui/error-banner";
import { DocumentMagnifier } from "@/components/ui/illustrations";
import { AnswerSkeleton } from "@/components/ui/loading-skeleton";
import { askQuestion, AskResponse, DocumentItem, listDocuments } from "@/lib/api";

export function QuestionPanel() {
  const [question, setQuestion] = useState("");
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [answer, setAnswer] = useState<AskResponse | null>(null);
  const [isLoading, setLoading] = useState(false);
  const [isLoadingDocs, setLoadingDocs] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDocuments() {
      setLoadingDocs(true);
      try {
        setDocuments(await listDocuments());
      } catch {
        setDocuments([]);
      } finally {
        setLoadingDocs(false);
      }
    }

    loadDocuments();
  }, []);

  function toggleDocument(id: string) {
    setSelectedIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setAnswer(null);

    try {
      setAnswer(await askQuestion(question, selectedIds));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Question failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,420px)_1fr]">
      <Card className="h-fit bg-gradient-to-br from-sage/10 via-white to-peach/10">
        <div className="mb-4 flex items-center gap-3 border-b border-line pb-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-moss/30 bg-moss/15">
            <Emoji symbol="🔎" size="md" decorative />
          </span>
          <div>
            <h2 className="text-sm font-semibold">Analyst workspace</h2>
            <p className="text-xs text-ink/60">Ask grounded compliance questions</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="grid gap-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold" htmlFor="question">
              <Emoji symbol="❓" size="sm" decorative />
              Compliance question
            </label>
            <textarea
              id="question"
              className="focus-ring mt-2 min-h-40 w-full resize-y rounded-lg border border-line bg-paper p-3 text-sm leading-6"
              value={question}
              placeholder="Example: Does this vendor contract mention breach notification and liability limits?"
              onChange={(event) => setQuestion(event.target.value)}
            />
          </div>

          <fieldset className="grid gap-2">
            <legend className="flex items-center gap-2 text-sm font-semibold">
              <Emoji symbol="📂" size="sm" decorative />
              Document scope
            </legend>
            <p className="text-xs leading-5 text-ink/60">Leave all unchecked to search every uploaded document.</p>
            {isLoadingDocs ? (
              <p className="text-sm text-ink/60">Loading documents...</p>
            ) : documents.length ? (
              <div className="grid max-h-48 gap-2 overflow-y-auto rounded-lg border border-line bg-paper p-3">
                {documents.map((document) => (
                  <label key={document.id} className="flex items-start gap-2 text-sm leading-6">
                    <input
                      type="checkbox"
                      className="mt-1 accent-moss"
                      checked={selectedIds.includes(document.id)}
                      onChange={() => toggleDocument(document.id)}
                    />
                    <span>
                      <span className="font-medium">{document.filename}</span>
                      <span className="block text-xs text-ink/55">
                        <Emoji symbol="🧩" size="sm" decorative /> {document.chunks_created} chunks
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            ) : (
              <p className="rounded-lg border border-dashed border-line px-3 py-2 text-sm text-ink/60">
                <Emoji symbol="📭" size="sm" decorative /> Upload a document first to enable scoped retrieval.
              </p>
            )}
          </fieldset>

          <Button type="submit" isLoading={isLoading} disabled={question.trim().length < 3}>
            <Send className="h-4 w-4" />
            {isLoading ? "Analyzing..." : "Ask question"}
          </Button>

          {error ? <ErrorBanner message={error} /> : null}
        </form>
      </Card>

      <div aria-live="polite">
        {isLoading ? (
          <AnswerSkeleton />
        ) : answer ? (
          <AnswerCard answer={answer} />
        ) : (
          <EmptyState
            emoji="🤔"
            illustration={<DocumentMagnifier className="h-28 w-28" />}
            title="Structured answers appear here"
            description="Upload a contract or policy, then ask a compliance question to see citations, confidence, risk level, and review routing."
            actionHref="/upload"
            actionLabel="Upload documents"
          />
        )}
      </div>
    </div>
  );
}
