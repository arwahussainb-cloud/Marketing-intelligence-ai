import type { Analysis, AnalysisSection } from "@/lib/ai/schema";
import { SECTION_LABELS } from "@/lib/ai/schema";

function safeUrl(u: string | null) {
  if (!u) return null;
  try {
    const url = new URL(u);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function Basis({ basis, url }: { basis: "verified" | "assumption"; url: string | null }) {
  const href = safeUrl(url);
  return basis === "verified" ? (
    <span className="ml-1 whitespace-nowrap rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700">
      {href ? <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="underline">Verified ↗</a> : "Verified"}
    </span>
  ) : (
    <span className="ml-1 whitespace-nowrap rounded bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-amber-700">Assumption</span>
  );
}

function SectionView({ s }: { s: AnalysisSection }) {
  return (
    <>
      {!s.available && <p className="mb-2 inline-block rounded bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600">Not available publicly</p>}
      <p className="text-sm text-zinc-700">{s.summary}</p>
      {s.findings.length > 0 && (
        <ul className="mt-3 space-y-2 text-sm">
          {s.findings.map((f, i) => (
            <li key={i} className="rounded-lg bg-zinc-50 px-3 py-2">{f.text}<Basis basis={f.basis} url={f.source_url} /></li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function AnalysisReport({ a }: { a: Analysis }) {
  return (
    <div className="space-y-3">
      <p className="text-xs text-zinc-500">
        <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-medium text-emerald-700">Verified</span> = seen on a public page (tap to open the source).{" "}
        <span className="rounded bg-amber-50 px-1.5 py-0.5 font-medium text-amber-700">Assumption</span> = AI inference to validate.
      </p>
      {SECTION_LABELS.map(([key, label]) => (
        <section key={key} className="rounded-2xl border border-zinc-200 bg-white p-5">
          <h3 className="mb-2 font-semibold">{label}</h3>
          {key === "competitors" ? (
            <>
              <p className="text-sm text-zinc-700">{a.competitors.summary}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {a.competitors.items.map((c, i) => (
                  <li key={i} className="rounded-lg bg-zinc-50 px-3 py-2">
                    <p className="font-medium">
                      {safeUrl(c.website) ? <a href={safeUrl(c.website)!} target="_blank" rel="noopener noreferrer nofollow" className="underline">{c.name}</a> : c.name}
                      <Basis basis={c.basis} url={c.source_url} />
                    </p>
                    <p className="text-zinc-600">{c.why_competitor}</p>
                  </li>
                ))}
                {a.competitors.items.length === 0 && <li className="text-zinc-500">No competitors identified from public sources.</li>}
              </ul>
            </>
          ) : key === "further_research" ? (
            <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700">
              {a.further_research.map((q, i) => <li key={i}>{q}</li>)}
            </ul>
          ) : (
            <SectionView s={a[key] as AnalysisSection} />
          )}
        </section>
      ))}
      {a.sources.length > 0 && (
        <section className="rounded-2xl border border-zinc-200 bg-white p-5">
          <h3 className="mb-2 font-semibold">Sources</h3>
          <ul className="space-y-1 text-sm">
            {a.sources.map((s, i) => {
              const href = safeUrl(s.url);
              return <li key={i} className="break-all">{href ? <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="underline">{s.title || href}</a> : s.title}</li>;
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
