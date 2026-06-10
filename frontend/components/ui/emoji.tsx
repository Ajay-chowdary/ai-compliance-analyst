type EmojiSize = "sm" | "md" | "lg" | "xl";

type EmojiProps = {
  symbol: string;
  size?: EmojiSize;
  label?: string;
  decorative?: boolean;
  className?: string;
  animate?: boolean;
};

const sizeClasses: Record<EmojiSize, string> = {
  sm: "emoji-sm",
  md: "emoji-md",
  lg: "emoji-lg",
  xl: "emoji-xl"
};

export function Emoji({ symbol, size = "md", label, decorative = true, className = "", animate = false }: EmojiProps) {
  const classes = `${sizeClasses[size]} inline-block select-none ${animate ? "animate-float" : ""} ${className}`;

  if (decorative) {
    return (
      <span className={classes} aria-hidden="true">
        {symbol}
      </span>
    );
  }

  return (
    <span className={classes} role="img" aria-label={label ?? symbol}>
      {symbol}
    </span>
  );
}
