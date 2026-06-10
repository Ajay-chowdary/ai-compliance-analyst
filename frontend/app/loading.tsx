import { LoadingSkeleton } from "@/components/ui/loading-skeleton";

export default function Loading() {
  return (
    <div className="grid gap-4">
      <div className="h-8 w-64 animate-pulse rounded bg-line/80" />
      <div className="h-4 w-full max-w-2xl animate-pulse rounded bg-line/70" />
      <LoadingSkeleton rows={8} className="mt-4" />
    </div>
  );
}
