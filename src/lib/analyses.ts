import "server-only";
import type { Analysis } from "@/lib/ai/schema";
import { monthStartUtc, PLAN_LIMITS, type Plan } from "@/lib/plans";
import { createClient } from "@/lib/supabase/server";

export type AnalysisRow = {
  id: string;
  project_id: string | null;
  status: "running" | "complete" | "failed";
  result: Analysis | null;
  error: string | null;
  model: string | null;
  input_tokens: number | null;
  output_tokens: number | null;
  web_searches: number | null;
  cost_usd: number | null;
  created_at: string;
  completed_at: string | null;
};

const COLUMNS = "id,project_id,status,result,error,model,input_tokens,output_tokens,web_searches,cost_usd,created_at,completed_at";
const STALE_MS = 6 * 60 * 1000; // a run can't take longer than the server time limit (5 min)

/** Treat runs that never finished (server stopped) as failed. */
function normalise(row: AnalysisRow): AnalysisRow {
  if (row.status === "running" && Date.now() - new Date(row.created_at).getTime() > STALE_MS) {
    return { ...row, status: "failed", error: row.error ?? "The analysis timed out. Please try again." };
  }
  return row;
}

export async function listAnalysesForProject(projectId: string): Promise<AnalysisRow[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("analyses").select(COLUMNS).eq("project_id", projectId).order("created_at", { ascending: false }).limit(20);
  return ((data ?? []) as AnalysisRow[]).map(normalise);
}

export type UsageSummary = { plan: Plan; isAdmin: boolean; used: number; limit: number | null; totalAnalyses: number };

export async function getUsage(): Promise<UsageSummary> {
  const supabase = await createClient();
  const { data: profile } = await supabase.from("profiles").select("plan,role").maybeSingle();
  const plan = ((profile?.plan as Plan) ?? "free") in PLAN_LIMITS ? ((profile?.plan as Plan) ?? "free") : "free";
  const isAdmin = profile?.role === "admin";
  const [{ count: used }, { count: total }] = await Promise.all([
    supabase.from("analyses").select("id", { count: "exact", head: true }).gte("created_at", monthStartUtc()),
    supabase.from("analyses").select("id", { count: "exact", head: true }),
  ]);
  return { plan, isAdmin, used: used ?? 0, limit: isAdmin ? null : PLAN_LIMITS[plan].analysesPerMonth, totalAnalyses: total ?? 0 };
}
