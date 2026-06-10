type LoadingSkeletonProps = {
  rows?: number;
  className?: string;
};

export function LoadingSkeleton({ rows = 4, className = "" }: LoadingSkeletonProps) {
  return (
    <div className={`grid gap-3 ${className}`} aria-hidden="true">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="h-4 animate-pulse rounded bg-line/80" style={{ width: `${100 - index * 8}%` }} />
      ))}
    </div>
  );
}

export function AnswerSkeleton() {
  return (
    <CardSkeleton>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="h-6 w-28 animate-pulse rounded bg-line/80" />
        <div className="h-8 w-36 animate-pulse rounded bg-line/80" />
      </div>
      <LoadingSkeleton rows={6} />
    </CardSkeleton>
  );
}

export function ReviewListSkeleton() {
  return (
    <div className="grid gap-4">
      {Array.from({ length: 2 }).map((_, index) => (
        <CardSkeleton key={index}>
          <LoadingSkeleton rows={5} />
        </CardSkeleton>
      ))}
    </div>
  );
}

function CardSkeleton({ children }: { children: React.ReactNode }) {
  return <div className="dashboard-card p-5">{children}</div>;
}
