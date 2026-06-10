import { QuestionPanel } from "@/components/question-panel";
import { PageHeader } from "@/components/ui/page-header";

export default function AskPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Question answering"
        title="Ask compliance questions"
        description="Inspect structured answers with evidence, confidence, risk level, and review routing. Optionally scope retrieval to specific uploaded documents."
      />
      <QuestionPanel />
    </div>
  );
}
