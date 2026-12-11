import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getUsage } from "@/lib/analyses";
import { getProspectList } from "@/lib/prospects";
import AddProspectForm from "./AddProspectForm";
import { DeleteListButton, DeleteProspectButton } from "./DeleteButtons";

function safeUrl(u: string | null) {
  if (!u) return null;
  try {
    const url = new URL(u);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

const CONF = { high: "bg-emerald-50 text-emerald-700", medium: "bg-amber-50 text-amber-700", low: "bg-zinc-100 text-zinc-600" };

export default async function ProspectListPage({ params }: PageProps<"/discovery/[listId]">) {
  const { listId } = await params;
  const [loaded, usage] = await Promise.all([getProspectList(listId), getUsage()]);
  if (!loaded) notFound();
  const canExport = usage.isAdmin || usage.plan === "agency";
  const { list, prospects } = loaded;

  return (
    <>
      <Link href="/discovery" className="text-sm text-zinc-500 underline">← All lists</Link>
      <div className="mt-3 flex items-start justify-between gap-4">
        <PageHeader title={list.name} subtitle={list.description ?? `${prospects.length} prospects`} />
        <DeleteListButton id={list.id} name={list.name} />
      </div>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <AddProspectForm listId={list.id} />
        {canExport ? (
          prospects.length > 0 && (
            <a href={`/api/prospect-lists/${list.id}/csv`} download className="rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-medium">Download CSV</a>
          )
        ) : (
          <p className="rounded-lg bg-zinc-50 px-3 py-2 text-xs text-zinc-500">Spreadsheet export is available on the Agency plan.</p>
        )}
      </div>

      {prospects.length === 0 && <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-500">No prospects in this list yet.</p>}
      <div className="grid gap-3">
        {prospects.map((p) => {
          const site = safeUrl(p.website);
          const source = safeUrl(p.source_url);
          return (
            <article key={p.id} className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold">{p.name}</h2>
                  <p className="text-zinc-500">{[p.industry, p.location].filter(Boolean).join(" · ")}</p>
                </div>
                <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${CONF[p.confidence]}`}>{p.confidence} confidence</span>
              </div>
              {p.match_reason && <p className="mt-3 text-zinc-700"><span className="font-medium">Why they match: </span>{p.match_reason}</p>}
              <dl className="mt-3 grid gap-1 text-zinc-600">
                {site && <div><dt className="inline">Website: </dt><dd className="inline break-all"><a href={site} target="_blank" rel="noopener noreferrer nofollow" className="underline">{p.website}</a></dd></div>}
                {p.contact_email && <div><dt className="inline">Email: </dt><dd className="inline break-all"><a href={`mailto:${p.contact_email}`} className="underline">{p.contact_email}</a></dd></div>}
                {p.contact_phone && <div><dt className="inline">Phone: </dt><dd className="inline"><a href={`tel:${p.contact_phone.replace(/[^\d+]/g, "")}`} className="underline">{p.contact_phone}</a></dd></div>}
                {p.notes && <div><dt className="inline">Notes: </dt><dd className="inline whitespace-pre-line">{p.notes}</dd></div>}
                <div className="text-xs text-zinc-400">
                  Researched {new Date(p.research_date + "T00:00:00").toLocaleDateString("en-IN")} ·{" "}
                  {source ? <a href={source} target="_blank" rel="noopener noreferrer nofollow" className="underline">Source ↗</a> : "Source unavailable"}
                </div>
              </dl>
              <div className="mt-3 text-right"><DeleteProspectButton id={p.id} name={p.name} /></div>
            </article>
          );
        })}
      </div>
    </>
  );
}
