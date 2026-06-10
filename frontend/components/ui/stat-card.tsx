import { LucideIcon } from "lucide-react";
import { Emoji } from "@/components/ui/emoji";

type StatCardProps = {
  label: string;
  value: string;
  icon?: LucideIcon;
  emoji?: string;
  accent?: "moss" | "amber" | "clay" | "olive" | "sage" | "peach" | "sunshine" | "coral";
};

const accents = {
  moss: "text-moss bg-moss/15 border-moss/25",
  amber: "text-amber bg-amber/15 border-amber/25",
  clay: "text-clay bg-clay/15 border-clay/25",
  olive: "text-olive bg-olive/15 border-olive/25",
  sage: "text-moss bg-sage/25 border-sage/40",
  peach: "text-terracotta bg-peach/40 border-peach/50",
  sunshine: "text-amber bg-sunshine/35 border-sunshine/50",
  coral: "text-terracotta bg-coral/20 border-coral/35"
};

const cardTints = {
  moss: "from-moss/5 to-white",
  amber: "from-amber/5 to-white",
  clay: "from-clay/5 to-white",
  olive: "from-olive/5 to-white",
  sage: "from-sage/10 to-white",
  peach: "from-peach/15 to-white",
  sunshine: "from-sunshine/10 to-white",
  coral: "from-coral/10 to-white"
};

export function StatCard({ label, value, icon: Icon, emoji, accent = "moss" }: StatCardProps) {
  return (
    <article className={`dashboard-card bg-gradient-to-br p-4 ${cardTints[accent]}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-ink/60">{label}</p>
          <p className="mt-1 text-xl font-semibold tracking-tight text-ink">{value}</p>
        </div>
        {emoji ? (
          <span className={`inline-flex rounded-lg border p-2 ${accents[accent]}`}>
            <Emoji symbol={emoji} size="md" decorative />
          </span>
        ) : Icon ? (
          <span className={`inline-flex rounded-lg border p-2 ${accents[accent]}`}>
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        ) : null}
      </div>
    </article>
  );
}
