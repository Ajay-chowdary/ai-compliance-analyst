import { RiskLevel } from "@/lib/api";
import { Emoji } from "@/components/ui/emoji";

type RiskBadgeProps = {
  level: RiskLevel | string;
};

const styles: Record<string, string> = {
  high: "bg-terracotta/15 text-terracotta border-terracotta/30",
  medium: "bg-amber/15 text-amber border-amber/30",
  low: "bg-moss/15 text-moss border-moss/30",
  unknown: "bg-paper text-ink/65 border-line"
};

const emojis: Record<string, string> = {
  high: "🔴",
  medium: "🟡",
  low: "🟢",
  unknown: "⚪"
};

export function RiskBadge({ level }: RiskBadgeProps) {
  const normalized = level.toLowerCase();
  const style = styles[normalized] ?? styles.unknown;
  const emoji = emojis[normalized] ?? emojis.unknown;

  return (
    <span className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${style}`}>
      <Emoji symbol={emoji} size="sm" decorative />
      {normalized} risk
    </span>
  );
}
