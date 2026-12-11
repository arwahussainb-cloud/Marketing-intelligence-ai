import { after, NextResponse, type NextRequest } from "next/server";
import { runBusinessAnalysis } from "@/lib/ai/analyzer";
import { getUsage } from "@/lib/analyses";
import { getProject } from "@/lib/projects";
import { createClient } from "@/lib/supabase/server";

// The AI research can take a few minutes; Vercel Hobby allows up to 300 seconds.
export const maxDuration = 300;

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: "AI analysis isn't configured yet." }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const projectId = typeof body?.projectId === "string" ? body.projectId : "";
  const project = await getProject(projectId); // RLS: only the owner's project is returned
  if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });

  const usage = await getUsage();
  if (usage.limit !== null && usage.used >= usage.limit) {
    return NextResponse.json(
      { error: `You've used all ${usage.limit} analyses included in your plan this month.` },
      { status: 429 },
    );
  }

  // One run at a time per project.
  const { count: running } = await supabase
    .from("analyses")
    .select("id", { count: "exact", head: true })
    .eq("project_id", project.id)
    .eq("status", "running")
    .gte("created_at", new Date(Date.now() - 6 * 60 * 1000).toISOString());
  if (running) return NextResponse.json({ error: "An analysis is already running for this project." }, { status: 409 });

  const { data: row, error } = await supabase.from("analyses").insert({ project_id: project.id }).select("id").single();
  if (error || !row) return NextResponse.json({ error: "Couldn't start the analysis." }, { status: 500 });

  // Do the slow AI work after replying, so the page can show progress.
  after(async () => {
    try {
      const { analysis, usage: u } = await runBusinessAnalysis(project);
      await supabase.from("analyses").update({
        status: "complete",
        result: analysis,
        model: u.model,
        input_tokens: u.inputTokens,
        output_tokens: u.outputTokens,
        web_searches: u.webSearches,
        cost_usd: u.costUsd,
        completed_at: new Date().toISOString(),
      }).eq("id", row.id);
    } catch (e) {
      console.error("analysis failed", row.id, e);
      const message = e instanceof Error && e.message.length < 200 ? e.message : "Something went wrong.";
      await supabase.from("analyses").update({
        status: "failed",
        error: message.includes("API key") || message.includes("401") ? "AI service authentication failed." : message,
        completed_at: new Date().toISOString(),
      }).eq("id", row.id);
    }
  });

  return NextResponse.json({ id: row.id });
}
