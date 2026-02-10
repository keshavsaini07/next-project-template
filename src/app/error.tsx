"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Something went wrong</h2>
      <p className="text-sm text-muted-foreground">Please try again.</p>

      <button onClick={reset} className="mt-4">
        Retry
      </button>
    </div>
  );
}
