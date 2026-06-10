type SpinnerProps = {
  className?: string;
  label?: string;
};

export function Spinner({ className = "h-4 w-4", label = "Loading" }: SpinnerProps) {
  return (
    <span className="inline-flex items-center gap-2" role="status" aria-live="polite">
      <span
        className={`inline-block animate-spin rounded-full border-2 border-current border-r-transparent ${className}`}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
