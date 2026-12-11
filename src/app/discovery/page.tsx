import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { listProjects } from "@/lib/projects";
import { listProspectLists } from "@/lib/prospects";
import NewListForm from "./NewListForm";

export default async function DiscoveryPage() {
  const [lists, projects] = await Promise.all([listProspectLists(), listProjects()]);
  const projectNames = new Map((projects.ok ? projects.projects : []).map((p) => [p.id, p.name]));

  return (
    <>
      <PageHeader title="Customer Discovery" subtitle="Organise real, publicly listed prospects into lists — each with its source." />

      <div className="mb-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
        <strong>Beta:</strong> lists and manual prospect entry work now. Automatic prospect search (from authorised business
        directories and search APIs) is coming later.
      </div>

      {!lists.ok && (
        <p role="alert" className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {lists.reason === "db-not-set-up" ? "The prospects database isn't set up yet — the setup script still needs to be run in Supabase." : "Couldn't load your lists. Please refresh."}
        </p>
      )}

      {lists.ok && (
        <div className="mb-8 grid gap-3 sm:grid-cols-2">
          {lists.data.map((l) => (
            <Link key={l.id} href={`/discovery/${l.id}`} className="rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-zinc-400">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-semibold">{l.name}</h2>
                <span className="text-xs text-zinc-400">{l.prospects?.[0]?.count ?? 0} prospects</span>
              </div>
              {l.description && <p className="mt-1 text-sm text-zinc-500">{l.description}</p>}
              {l.project_id && projectNames.get(l.project_id) && <p className="mt-2 text-xs text-zinc-400">Project: {projectNames.get(l.project_id)}</p>}
            </Link>
          ))}
          {lists.data.length === 0 && <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-500 sm:col-span-2">No lists yet. Create your first one below.</p>}
        </div>
      )}

      {lists.ok && <NewListForm projects={(projects.ok ? projects.projects : []).map((p) => ({ id: p.id, name: p.name }))} />}
    </>
  );
}
