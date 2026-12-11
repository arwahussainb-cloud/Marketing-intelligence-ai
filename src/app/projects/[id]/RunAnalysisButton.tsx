"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RunAnalysisButton({ projectId, disabledReason }: { projectId: string; disabledReason?: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function start() {
    setPending(true);
    setError(null);
    const res = await fetch("/api/analyses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (!res || !res.ok) setError(data.error ?? "Couldn't start the analysis. Check your connection.");
    setPending(false);
    router.refresh();
  }

  return (
    <div>
      <button
        onClick={start}
        disabled={pending || !!disabledReason}
        className="rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white disabled:opacity-50"
      >
        {pending ? "Starting…" : "Run AI analysis"}
      </button>
      {disabledReason && <p className="mt-2 text-sm text-zinc-500">{disabledReason}</p>}
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
