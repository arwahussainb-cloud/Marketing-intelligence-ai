"use client";

import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { NAV_ITEMS } from "@/lib/nav";
import { useProjects } from "@/lib/projects";

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold tabular-nums">{value}</p>
      {note && <p className="mt-1 text-xs text-zinc-400">{note}</p>}
    </div>
  );
}

export default function Dashboard() {
  const projects = useProjects();

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Your marketing intelligence at a glance." />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Projects" value={projects ? String(projects.length) : "–"} />
        <Stat label="Analyses" value="0" note="Analyzer: Phase 2" />
        <Stat label="ICPs" value="0" note="Phase 2" />
        <Stat label="Prospects" value="0" note="Phase 3" />
      </div>

      <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Recent projects</h2>
          <Link href="/analyzer" className="rounded-lg bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white">
            New project
          </Link>
        </div>
        {projects && projects.length === 0 && (
          <p className="mt-4 text-sm text-zinc-500">No projects yet. Start by adding a business.</p>
        )}
        <ul className="mt-4 divide-y divide-zinc-100">
          {projects?.slice(0, 5).map((p) => (
            <li key={p.id} className="flex items-center justify-between py-3 text-sm">
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-zinc-500">{[p.industry, p.location].filter(Boolean).join(" · ")}</p>
              </div>
              <span className="text-xs text-zinc-400">{new Date(p.createdAt).toLocaleDateString()}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 font-semibold">Modules</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {NAV_ITEMS.filter((n) => n.href !== "/").map((n) => (
            <Link key={n.href} href={n.href} className="rounded-2xl border border-zinc-200 bg-white p-4 transition hover:border-zinc-400">
              <div className="flex items-center justify-between">
                <p className="font-medium">{n.label}</p>
                <span className="text-[11px] text-zinc-400">
                  {n.status === "ready" ? "Available" : n.status === "partial" ? "Beta" : `Phase ${n.phase}`}
                </span>
              </div>
              <p className="mt-1 text-sm text-zinc-500">{n.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-5 text-sm">
        <h2 className="font-semibold">Subscription</h2>
        <p className="mt-2 text-zinc-500">Development preview — accounts and plans are added in Phase 4. No payments are taken.</p>
      </section>
    </>
  );
}
