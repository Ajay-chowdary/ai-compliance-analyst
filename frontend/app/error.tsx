"use client";

import { useEffect } from "react";
import { ErrorBanner } from "@/components/ui/error-banner";

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorBanner
      message={error.message || "Something went wrong while rendering this page."}
      onRetry={reset}
    />
  );
}
