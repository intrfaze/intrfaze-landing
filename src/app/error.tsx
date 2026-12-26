"use client";

import { useEffect } from "react";
import { RetryButton } from "@/components/ui/retry-button";
import { StatusScreen } from "@/components/ui/status-screen";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen
      code="500"
      title="Something broke."
      message="This page couldn't load because of a problem on our side. Try again, or come back in a few minutes."
    >
      <RetryButton onRetry={retry} />
    </StatusScreen>
  );
}
