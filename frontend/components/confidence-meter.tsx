type ConfidenceMeterProps = {
  value: number;
};

function clamp(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function barColor(value: number): string {
  if (value >= 0.75) return "bg-moss";
  if (value >= 0.5) return "bg-amber";
  return "bg-terracotta";
}

export function ConfidenceMeter({ value }: ConfidenceMeterProps) {
  const normalized = clamp(value);
  const percentage = Math.round(normalized * 100);

  return (
    <div className="min-w-36">
      <div className="mb-1 flex items-center justify-between text-xs font-medium text-ink/65">
        <span>Confidence</span>
        <span>{percentage}%</span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={`h-2 rounded-full transition-all duration-500 ${barColor(normalized)}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
