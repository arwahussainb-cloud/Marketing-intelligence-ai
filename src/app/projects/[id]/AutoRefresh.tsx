"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

/** While an analysis is running, refresh the page every few seconds and show elapsed time. */
export default function AutoRefresh({ startedAt }: { startedAt: string }) {
  const router = useRouter();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const tick = setInterval(() => setNow(Date.now()), 1000);
    const refresh = setInterval(() => router.refresh(), 5000);
    return () => { clearInterval(tick); clearInterval(refresh); };
  }, [router]);
  const secs = Math.max(0, Math.round((now - new Date(startedAt).getTime()) / 1000));
  return (
    <div role="status" className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-5 text-sm">
      <span className="h-3 w-3 animate-pulse rounded-full bg-amber-500" />
      <div>
        <p className="font-medium">Researching… {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}</p>
        <p className="text-zinc-500">Reading the website and searching for competitors. This usually takes 1–3 minutes. You can leave this page and come back.</p>
      </div>
    </div>
  );
}
