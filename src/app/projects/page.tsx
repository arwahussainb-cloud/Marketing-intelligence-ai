"use client";

import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { BusinessProject, deleteProject, useProjects } from "@/lib/projects";

export default function Projects() {
  const projects = useProjects();

  function remove(p: BusinessProject) {
    if (!confirm(`Delete “${p.name}”?`)) return;
    deleteProject(p.id);
  }

  return (
    <>
      <PageHeader title="Saved Projects" subtitle="Your businesses and their research history." />
      <p className="mb-4 text-xs text-zinc-400">Stored in this browser only until accounts are connected.</p>
      {projects && projects.length === 0 && (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-500">
          No projects yet. <Link href="/analyzer" className="font-medium text-zinc-900 underline">Add your first business</Link>.
        </div>
      )}
      <div className="grid gap-3">
        {projects?.map((p) => (
          <article key={p.id} className="rounded-2xl border border-zinc-200 bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold">{p.name}</h2>
                <p className="text-sm text-zinc-500">{[p.industry, p.location].filter(Boolean).join(" · ")}</p>
              </div>
              <button onClick={() => remove(p)} className="text-sm text-red-600">Delete</button>
            </div>
            {p.description && <p className="mt-3 text-sm text-zinc-700">{p.description}</p>}
            <dl className="mt-3 grid gap-1 text-sm text-zinc-500">
              {p.website && <div><dt className="inline">Website: </dt><dd className="inline">{p.website}</dd></div>}
              {p.instagram && <div><dt className="inline">Instagram: </dt><dd className="inline">{p.instagram}</dd></div>}
              <div>Added {new Date(p.createdAt).toLocaleString()}</div>
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}
