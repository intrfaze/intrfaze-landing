"use client";

import { useEffect } from "react";
import { RetryButton } from "@/components/ui/retry-button";
import { StatusScreen } from "@/components/ui/status-screen";
import "./globals.css";

/** Replaces the root layout when the layout itself fails, so it stands alone. */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en-GB">
      <body>
        <title>Something broke — Intrfaze Lab</title>
        <StatusScreen
          code="500"
          title="Something broke."
          message="The site couldn't load because of a problem on our side. Try again, or come back in a few minutes."
        >
          <RetryButton onRetry={retry} />
        </StatusScreen>
      </body>
    </html>
  );
}
