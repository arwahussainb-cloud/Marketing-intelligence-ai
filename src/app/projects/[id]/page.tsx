import Link from "next/link";
import { notFound } from "next/navigation";
import AnalysisReport from "@/components/AnalysisReport";
import PageHeader from "@/components/PageHeader";
import { getUsage, listAnalysesForProject } from "@/lib/analyses";
import { getProject } from "@/lib/projects";
import AutoRefresh from "./AutoRefresh";
import RunAnalysisButton from "./RunAnalysisButton";

const inr = (usd: number) => `≈ ₹${(usd * 88).toFixed(0)}`;

export default async function ProjectPage({ params, searchParams }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const sp = await searchParams;
  const aiReady = !!process.env.ANTHROPIC_API_KEY;
  const project = await getProject(id);
  if (!project) notFound();
  const [analyses, usage] = await Promise.all([listAnalysesForProject(project.id), getUsage()]);
  const latest = analyses[0];
  const running = latest?.status === "running";
  const lastComplete = analyses.find((a) => a.status === "complete");
  const atLimit = usage.limit !== null && usage.used >= usage.limit;

  return (
    <>
      <Link href="/projects" className="text-sm text-zinc-500 underline">← All projects</Link>
      <div className="mt-3"><PageHeader title={project.name} subtitle={[project.industry, project.location].filter(Boolean).join(" · ")} /></div>
      {sp.saved === "1" && <p role="status" className="mb-6 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">Changes saved.</p>}

      <section className="mb-6 rounded-2xl border border-zinc-200 bg-white p-5 text-sm">
        <dl className="grid gap-1 text-zinc-600">
          {project.website && <div><dt className="inline font-medium text-zinc-900">Website: </dt><dd className="inline break-all">{project.website}</dd></div>}
          {project.instagram && <div><dt className="inline font-medium text-zinc-900">Instagram: </dt><dd className="inline break-all">{project.instagram}</dd></div>}
          {project.description && <div><dt className="font-medium text-zinc-900">Products or services</dt><dd className="whitespace-pre-line">{project.description}</dd></div>}
        </dl>
        <Link href={`/projects/${project.id}/edit`} className="mt-3 inline-block text-sm font-medium underline">Edit details</Link>
        <div className="mt-4 border-t border-zinc-100 pt-4">
          {aiReady ? (
            <RunAnalysisButton
              projectId={project.id}
              disabledReason={running ? "An analysis is running." : atLimit ? `Monthly limit reached (${usage.used}/${usage.limit}).` : undefined}
            />
          ) : (
            <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
              <strong>AI analysis is paused.</strong> It switches on once the Claude API key is added to the app’s settings.
            </p>
          )}
          <p className="mt-2 text-xs text-zinc-400">
            {usage.limit === null ? "Admin account: no monthly limit." : `${usage.used} of ${usage.limit} analyses used this month.`}
            {!project.website && " Tip: add a website for a much better analysis."}
          </p>
        </div>
      </section>

      {running && <div className="mb-6"><AutoRefresh startedAt={latest.created_at} /></div>}
      {latest?.status === "failed" && (
        <p role="alert" className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">Last analysis failed: {latest.error ?? "unknown error"} It did not produce a report.</p>
      )}

      {lastComplete?.result ? (
        <>
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold">Business analysis</h2>
            <p className="text-xs text-zinc-400">
              {new Date(lastComplete.completed_at ?? lastComplete.created_at).toLocaleString("en-IN")}
              {usage.isAdmin && lastComplete.cost_usd != null && ` · AI cost $${Number(lastComplete.cost_usd).toFixed(3)} (${inr(Number(lastComplete.cost_usd))}) · ${lastComplete.web_searches ?? 0} searches`}
            </p>
          </div>
          <AnalysisReport a={lastComplete.result} />
        </>
      ) : (
        !running && <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-500">No analysis yet.{aiReady && " Tap “Run AI analysis” to research this business."}</p>
      )}
    </>
  );
}
