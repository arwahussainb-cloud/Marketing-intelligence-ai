import "server-only";
import { createClient } from "@/lib/supabase/server";

export type BusinessProject = {
  id: string;
  name: string;
  website: string | null;
  instagram: string | null;
  industry: string;
  location: string | null;
  description: string | null;
  created_at: string;
};

export type ProjectsResult =
  | { ok: true; projects: BusinessProject[] }
  | { ok: false; reason: "db-not-set-up" | "error"; detail?: string };

/** The signed-in user's projects. Row-level security limits results to their own rows. */
export async function listProjects(limit = 100): Promise<ProjectsResult> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("id,name,website,instagram,industry,location,description,created_at")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) {
    const missing = error.code === "PGRST205" || error.code === "42P01";
    return { ok: false, reason: missing ? "db-not-set-up" : "error", detail: error.message };
  }
  return { ok: true, projects: data ?? [] };
}

export async function getProject(id: string): Promise<BusinessProject | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("id,name,website,instagram,industry,location,description,created_at")
    .eq("id", id)
    .maybeSingle();
  return data;
}
