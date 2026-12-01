"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Keep detailed errors in server-side logs; do not expose internals to visitors.
    console.error("Application rendering error", error.digest ?? "No error digest");
  }, [error]);

  return (
    <section className="page container">
      <div className="error-panel">
        <span className="eyebrow">APPLICATION ERROR</span>
        <h1>Something went wrong.</h1>
        <p className="muted">The page could not be displayed. Try again or return to the overview.</p>
        <div className="actions">
          <button type="button" className="button" onClick={() => reset()}>Try again</button>
          <Link className="text-link" href="/">Return to overview</Link>
        </div>
      </div>
    </section>
  );
}