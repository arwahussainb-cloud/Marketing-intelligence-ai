import "server-only";
import { createClient } from "@/lib/supabase/server";

export type ProspectList = {
  id: string; name: string; description: string | null; project_id: string | null; created_at: string;
  prospects?: { count: number }[];
};
export type Prospect = {
  id: string; list_id: string; name: string; website: string | null; contact_email: string | null;
  contact_phone: string | null; location: string | null; industry: string | null; match_reason: string | null;
  source_url: string; research_date: string; confidence: "low" | "medium" | "high"; notes: string | null; created_at: string;
};

export type Loaded<T> = { ok: true; data: T } | { ok: false; reason: "db-not-set-up" | "error" };

const missing = (code?: string) => code === "PGRST205" || code === "42P01";

export async function listProspectLists(): Promise<Loaded<ProspectList[]>> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("prospect_lists")
    .select("id,name,description,project_id,created_at,prospects(count)")
    .order("created_at", { ascending: false });
  if (error) return { ok: false, reason: missing(error.code) ? "db-not-set-up" : "error" };
  return { ok: true, data: data ?? [] };
}

export async function getProspectList(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const supabase = await createClient();
  const { data: list } = await supabase.from("prospect_lists").select("id,name,description,project_id,created_at").eq("id", id).maybeSingle();
  if (!list) return null;
  const { data: prospects } = await supabase
    .from("prospects")
    .select("id,list_id,name,website,contact_email,contact_phone,location,industry,match_reason,source_url,research_date,confidence,notes,created_at")
    .eq("list_id", id)
    .order("created_at", { ascending: false });
  return { list: list as ProspectList, prospects: (prospects ?? []) as Prospect[] };
}

export async function countSavedProspects(): Promise<number | null> {
  const supabase = await createClient();
  const { count, error } = await supabase.from("prospects").select("id", { count: "exact", head: true });
  return error ? null : count ?? 0;
}
