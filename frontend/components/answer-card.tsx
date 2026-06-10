import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { AskResponse } from "@/lib/api";
import { CitationViewer } from "@/components/citation-viewer";
import { ConfidenceMeter } from "@/components/confidence-meter";
import { RiskBadge } from "@/components/risk-badge";
import { Card } from "@/components/ui/card";
import { Emoji } from "@/components/ui/emoji";
import { StatusBadge } from "@/components/ui/status-badge";

type AnswerCardProps = {
  answer: AskResponse;
};

export function AnswerCard({ answer }: AnswerCardProps) {
  return (
    <Card aria-live="polite" className="overflow-hidden bg-gradient-to-br from-white via-paper to-sage/5">
      {answer.needs_review ? (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber/30 bg-gradient-to-r from-amber/15 to-peach/10 px-4 py-3">
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-4 w-4 text-amber" aria-hidden="true" />
            <p className="text-sm leading-6 text-ink/80">
              <Emoji symbol="👀" size="sm" decorative /> Routed for human review due to low confidence or citation issues.
            </p>
          </div>
          <Link href="/reviews" className="text-sm font-semibold text-moss underline-offset-2 hover:underline">
            Open review queue →
          </Link>
        </div>
      ) : null}

      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <RiskBadge level={answer.risk_level} />
          <StatusBadge status={answer.status} />
        </div>
        <ConfidenceMeter value={answer.confidence} />
      </div>

      <div className="space-y-5">
        <section>
          <div className="mb-2 flex items-center gap-2">
            <Emoji symbol="💬" size="md" decorative />
            <h2 className="text-base font-semibold">Answer</h2>
          </div>
          <p className="rounded-lg border border-line bg-paper p-4 text-sm leading-7 text-ink/80">{answer.answer}</p>
        </section>

        <section>
          <div className="mb-2 flex items-center gap-2">
            <Emoji symbol="💡" size="md" decorative />
            <h2 className="text-base font-semibold">Recommended action</h2>
          </div>
          <p className="rounded-lg border border-sunshine/40 bg-gradient-to-r from-sunshine/20 to-peach/10 p-4 text-sm leading-7 text-ink/80">
            {answer.recommended_action}
          </p>
        </section>

        <section>
          <div className="mb-3 flex items-center gap-2">
            <Emoji symbol="📎" size="md" decorative />
            <h2 className="text-base font-semibold">Evidence</h2>
          </div>
          <CitationViewer citations={answer.citations} />
        </section>
      </div>
    </Card>
  );
}
