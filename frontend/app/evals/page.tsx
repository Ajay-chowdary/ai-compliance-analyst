import { EvalResults } from "@/components/eval-results";
import { Card } from "@/components/ui/card";
import { Emoji } from "@/components/ui/emoji";
import { PageHeader } from "@/components/ui/page-header";

export default function EvalsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Quality measurement"
        title="Evaluation dashboard"
        description="Run the Python harness from the repository root to score answer correctness, citation accuracy, risk classification, and hallucination flags."
      />
      <EvalResults />
      <Card className="bg-gradient-to-br from-sage/10 via-white to-sunshine/10">
        <div className="flex items-start gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-moss/30 bg-moss/15">
            <Emoji symbol="⌨️" size="lg" decorative />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="flex items-center gap-2 text-base font-semibold">
              <Emoji symbol="🧪" size="sm" decorative />
              Run the harness
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink/65">
              Start the backend, upload the sample contract used by the eval cases, then run the command below from the
              project root.
            </p>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-ink p-4 text-sm text-paper">
              python evals/run_evals.py
            </pre>
          </div>
        </div>
      </Card>
    </div>
  );
}
