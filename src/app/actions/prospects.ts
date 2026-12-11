"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type FormResult = { error?: string; ok?: boolean } | undefined;

const UUID = /^[0-9a-f-]{36}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanUrl(v: string): string | null | false {
  if (!v) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    if (!["http:", "https:"].includes(u.protocol) || !u.hostname.includes(".")) return false;
    return u.toString();
  } catch {
    return false;
  }
}

export async function createList(_: FormResult, form: FormData): Promise<FormResult> {
  const name = String(form.get("name") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  const projectId = String(form.get("project_id") ?? "");
  if (!name) return { error: "Please give the list a name." };
  if (name.length > 120) return { error: "List name is too long." };
  if (description.length > 1000) return { error: "Description is too long." };

  const supabase = await createClient();
  const { data, error } = await supabase.from("prospect_lists").insert({
    name, description: description || null, project_id: UUID.test(projectId) ? projectId : null,
  }).select("id").single();
  if (error) return { error: error.code === "PGRST205" ? "The database isn't set up yet." : "Couldn't create the list." };
  revalidatePath("/", "layout");
  redirect(`/discovery/${data.id}`);
}

export async function deleteList(id: string) {
  if (!UUID.test(id)) return;
  const supabase = await createClient();
  await supabase.from("prospect_lists").delete().eq("id", id);
  revalidatePath("/", "layout");
  redirect("/discovery");
}

export async function addProspect(_: FormResult, form: FormData): Promise<FormResult> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const listId = get("list_id");
  const name = get("name");
  const website = cleanUrl(get("website"));
  const source = cleanUrl(get("source_url"));
  const email = get("contact_email");
  const phone = get("contact_phone");
  const confidence = get("confidence");
  const date = get("research_date");

  if (!UUID.test(listId)) return { error: "List not found." };
  if (!name) return { error: "Please enter the prospect's business name." };
  if (website === false) return { error: "The website address doesn't look valid." };
  if (source === false) return { error: "The source link doesn't look valid." };
  if (!source) return { error: "Please add the source link where you found this prospect." };
  if (email && !EMAIL.test(email)) return { error: "The email address doesn't look valid." };
  if (phone && !/^[+()\d\s-]{6,20}$/.test(phone)) return { error: "The phone number doesn't look valid." };
  if (!["low", "medium", "high"].includes(confidence)) return { error: "Please choose a confidence level." };
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) return { error: "Please choose a valid research date." };
  for (const k of ["match_reason", "notes"]) if (get(k).length > 2000) return { error: "Text is too long (max 2,000 characters)." };

  const supabase = await createClient();
  const { error } = await supabase.from("prospects").insert({
    list_id: listId, name, website, source_url: source,
    contact_email: email || null, contact_phone: phone || null,
    location: get("location") || null, industry: get("industry") || null,
    match_reason: get("match_reason") || null, notes: get("notes") || null,
    confidence, ...(date ? { research_date: date } : {}),
  });
  if (error) return { error: "Couldn't save the prospect. Please try again." };
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function deleteProspect(id: string) {
  if (!UUID.test(id)) return;
  const supabase = await createClient();
  await supabase.from("prospects").delete().eq("id", id);
  revalidatePath("/", "layout");
}
