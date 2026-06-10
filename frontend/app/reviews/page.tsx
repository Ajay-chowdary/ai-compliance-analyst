import { ReviewQueue } from "@/components/review-queue";
import { PageHeader } from "@/components/ui/page-header";

export default function ReviewsPage() {
  return (
    <div className="grid gap-6">
      <PageHeader
        eyebrow="Human in the loop"
        title="Human review queue"
        description="Review low-confidence answers, unsupported citations, and risky findings. Approve, reject, or save edited answers with reviewer notes."
      />
      <ReviewQueue />
    </div>
  );
}
