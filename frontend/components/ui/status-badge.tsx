import { Emoji } from "@/components/ui/emoji";

type StatusBadgeProps = {
  status: string;
};

const config: Record<string, { style: string; emoji: string }> = {
  approved: { style: "bg-moss/15 text-moss border-moss/30", emoji: "✅" },
  rejected: { style: "bg-terracotta/15 text-terracotta border-terracotta/30", emoji: "❌" },
  pending: { style: "bg-amber/15 text-amber border-amber/30", emoji: "⏳" },
  needs_review: { style: "bg-clay/15 text-clay border-clay/30", emoji: "⚠️" }
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const normalized = status.toLowerCase().replace(/\s+/g, "_");
  const entry = config[normalized] ?? { style: "bg-paper text-ink/65 border-line", emoji: "📌" };

  return (
    <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold uppercase ${entry.style}`}>
      <Emoji symbol={entry.emoji} size="sm" decorative />
      {status.replace(/_/g, " ")}
    </span>
  );
}
