import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Emoji } from "@/components/ui/emoji";
import { ComplianceChecklist } from "@/components/ui/illustrations";
import { StatCard } from "@/components/ui/stat-card";

const stats = [
  { label: "RAG pipeline", value: "Chunked + cited", emoji: "🧩", accent: "sage" as const },
  { label: "Agent workflow", value: "6 steps", emoji: "⚡", accent: "sunshine" as const },
  { label: "Review routing", value: "< 75% confidence", emoji: "👀", accent: "peach" as const }
];

const actions = [
  {
    href: "/upload",
    label: "Upload documents",
    description: "Ingest PDF, DOCX, TXT, and Markdown with chunking and embeddings.",
    emoji: "📤",
    tint: "from-peach/25 to-white border-peach/30"
  },
  {
    href: "/ask",
    label: "Ask questions",
    description: "Get structured answers with citations, confidence, and risk scoring.",
    emoji: "💬",
    tint: "from-sage/20 to-white border-sage/30"
  },
  {
    href: "/reviews",
    label: "Review queue",
    description: "Approve, reject, or edit uncertain answers before they ship.",
    emoji: "⚖️",
    tint: "from-sunshine/20 to-white border-sunshine/40"
  },
  {
    href: "/evals",
    label: "Evaluation results",
    description: "Track correctness, citation accuracy, and hallucination flags.",
    emoji: "📊",
    tint: "from-coral/15 to-white border-coral/30"
  }
];

const workflow = [
  { step: "Query classification", emoji: "🏷️" },
  { step: "Document retrieval", emoji: "🔍" },
  { step: "Answer generation", emoji: "✍️" },
  { step: "Citation verification", emoji: "📎" },
  { step: "Risk scoring", emoji: "⚠️" },
  { step: "Human review routing", emoji: "👤" }
];

export default function Home() {
  return (
    <div className="grid gap-6">
      <section className="cartoon-panel overflow-hidden lg:grid lg:grid-cols-[1.1fr_0.9fr]">
        <div className="p-6 sm:p-8">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-olive">
            <Emoji symbol="🛡️" size="sm" decorative />
            <Emoji symbol="📑" size="sm" decorative />
            Compliance dashboard
          </p>
          <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Grounded compliance answers with citations and human review.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-ink/70 sm:text-base">
            Upload source documents, ask compliance questions, and inspect structured answers backed by evidence.
            Low-confidence responses route to a reviewer instead of shipping unchecked.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/upload">
              <Button>
                <Emoji symbol="📤" size="sm" decorative />
                Start upload
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/ask">
              <Button variant="secondary">
                <Emoji symbol="💬" size="sm" decorative />
                Ask a question
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 border-t border-line bg-gradient-to-br from-sage/10 via-paper to-peach/15 p-6 lg:border-l lg:border-t-0">
          <ComplianceChecklist className="h-28 w-28 sm:h-32 sm:w-32" />
          <div className="grid w-full gap-3">
            {stats.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} emoji={stat.emoji} accent={stat.accent} />
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className={`focus-ring dashboard-card bg-gradient-to-br p-5 transition hover:-translate-y-0.5 hover:shadow-colorful ${action.tint}`}
          >
            <span className="inline-flex rounded-full border border-line bg-white p-2 shadow-card">
              <Emoji symbol={action.emoji} size="lg" decorative />
            </span>
            <p className="mt-4 font-semibold">{action.label}</p>
            <p className="mt-2 text-sm leading-6 text-ink/60">{action.description}</p>
          </Link>
        ))}
      </section>

      <section className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <Card className="bg-gradient-to-br from-sage/10 to-white">
          <div className="mb-4 flex items-center gap-2">
            <Emoji symbol="🎯" size="md" decorative />
            <h2 className="text-lg font-semibold">Built for reliability</h2>
          </div>
          <p className="text-sm leading-7 text-ink/70">
            This portfolio project demonstrates production-minded AI engineering: retrieval-augmented generation,
            structured outputs, citation verification, confidence thresholds, and a human review loop when automation
            is not enough.
          </p>
        </Card>

        <Card className="bg-gradient-to-br from-sunshine/10 to-white">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Emoji symbol="⚡" size="md" decorative />
            Agent workflow
          </h2>
          <ol className="mt-4 grid gap-2">
            {workflow.map((item, index) => (
              <li
                key={item.step}
                className="flex items-center gap-3 rounded-lg border border-line bg-paper px-3 py-2.5 text-sm"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold shadow-card">
                  {index + 1}
                </span>
                <Emoji symbol={item.emoji} size="sm" decorative />
                {item.step}
              </li>
            ))}
          </ol>
        </Card>
      </section>
    </div>
  );
}
