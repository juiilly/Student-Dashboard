"use client";

import { RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-obsidian px-6 text-slate-100">
      <section className="max-w-md rounded-lg border border-white/10 bg-white/[0.04] p-6 shadow-glow">
        <p className="text-sm uppercase text-ion">Dashboard paused</p>
        <h1 className="mt-3 text-2xl font-semibold">Something failed while rendering.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">{error.message}</p>
        <button
          type="button"
          onClick={reset}
          className="focus-ring mt-6 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/15"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          Retry
        </button>
      </section>
    </main>
  );
}
