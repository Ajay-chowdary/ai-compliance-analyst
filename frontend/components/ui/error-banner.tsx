import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type ErrorBannerProps = {
  message: string;
  onRetry?: () => void;
};

export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-terracotta/25 bg-terracotta/5 p-4" role="alert">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />
        <p className="text-sm leading-6 text-terracotta">{message}</p>
      </div>
      {onRetry ? (
        <Button variant="secondary" className="h-9" onClick={onRetry}>
          <RefreshCw className="h-4 w-4" />
          Retry
        </Button>
      ) : null}
    </div>
  );
}
