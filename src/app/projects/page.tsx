import Link from "next/link";
import DbNotice from "@/components/DbNotice";
import PageHeader from "@/components/PageHeader";
import { listProjects } from "@/lib/projects";
import DeleteButton from "./DeleteButton";

export default async function Projects() {
  const result = await listProjects();
  const projects = result.ok ? result.projects : [];
  return (
    <>
      <PageHeader title="Saved Projects" subtitle="Your businesses and their research history." />
      <DbNotice result={result} />
      {result.ok && projects.length === 0 && (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-500">
          No projects yet. <Link href="/analyzer" className="font-medium text-zinc-900 underline">Add your first business</Link>.
        </div>
      )}
      <div className="grid gap-3">
        {projects.map((p) => (
          <article key={p.id} className="rounded-2xl border border-zinc-200 bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold"><Link href={`/projects/${p.id}`} className="underline-offset-2 hover:underline">{p.name}</Link></h2>
                <p className="text-sm text-zinc-500">{[p.industry, p.location].filter(Boolean).join(" · ")}</p>
              </div>
              <DeleteButton id={p.id} name={p.name} />
            </div>
            {p.description && <p className="mt-3 whitespace-pre-line text-sm text-zinc-700">{p.description}</p>}
            <dl className="mt-3 grid gap-1 text-sm text-zinc-500">
              {p.website && <div><dt className="inline">Website: </dt><dd className="inline break-all"><a className="underline" href={p.website} target="_blank" rel="noopener noreferrer">{p.website}</a></dd></div>}
              {p.instagram && <div><dt className="inline">Instagram: </dt><dd className="inline break-all"><a className="underline" href={p.instagram} target="_blank" rel="noopener noreferrer">{p.instagram}</a></dd></div>}
              <div>Added {new Date(p.created_at).toLocaleString("en-IN")}</div>
            </dl>
            <Link href={`/projects/${p.id}`} className="mt-4 inline-block rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white">Open &amp; analyse</Link>
          </article>
        ))}
      </div>
    </>
  );
}
