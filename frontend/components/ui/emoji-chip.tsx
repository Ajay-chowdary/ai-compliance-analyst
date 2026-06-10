import { Emoji } from "@/components/ui/emoji";

type EmojiChipProps = {
  emoji: string;
  label: string;
  tint?: "peach" | "sage" | "sunshine" | "coral" | "sand" | "moss";
};

const tints = {
  peach: "border-peach/40 bg-peach/25 text-ink",
  sage: "border-sage/40 bg-sage/20 text-ink",
  sunshine: "border-sunshine/50 bg-sunshine/30 text-ink",
  coral: "border-coral/40 bg-coral/20 text-ink",
  sand: "border-sand bg-sand/60 text-ink",
  moss: "border-moss/30 bg-moss/10 text-ink"
};

export function EmojiChip({ emoji, label, tint = "sand" }: EmojiChipProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${tints[tint]}`}>
      <Emoji symbol={emoji} size="sm" decorative />
      {label}
    </span>
  );
}
