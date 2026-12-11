"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { INDUSTRIES } from "@/lib/industries";
import { createClient } from "@/lib/supabase/server";

export type ProjectFormState = { error?: string; savedName?: string; savedId?: string } | undefined;

function normaliseUrl(v: string): string | null | false {
  if (!v) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    if (!["http:", "https:"].includes(u.protocol) || !u.hostname.includes(".")) return false;
    return u.toString();
  } catch {
    return false;
  }
}

function normaliseInstagram(v: string): string | null | false {
  if (!v) return null;
  const m = v.match(/^(?:https?:\/\/)?(?:www\.)?instagram\.com\/([A-Za-z0-9._]{1,30})\/?/i) ?? v.match(/^@?([A-Za-z0-9._]{1,30})$/);
  return m ? `https://www.instagram.com/${m[1]}/` : false;
}

type ProjectFields = {
  name: string; industry: string; website: string | null; instagram: string | null;
  location: string | null; description: string | null;
};

/** Validates the form. Returns the cleaned fields, or an error message. */
function readProjectForm(form: FormData): ProjectFields | string {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const name = get("name");
  const industry = get("industry");
  const website = normaliseUrl(get("website"));
  const instagram = normaliseInstagram(get("instagram"));
  const description = get("description");
  const location = get("location");

  if (!name) return "Please enter the business name.";
  if (name.length > 200) return "Business name is too long.";
  if (!INDUSTRIES.includes(industry)) return "Please choose an industry.";
  if (website === false) return "The website address doesn't look valid.";
  if (instagram === false) return "Enter an Instagram profile link or @handle.";
  if (location.length > 200) return "Location is too long.";
  if (description.length > 5000) return "Description is too long (max 5,000 characters).";
  return { name, industry, website, instagram, location: location || null, description: description || null };
}

export async function createProject(_: ProjectFormState, form: FormData): Promise<ProjectFormState> {
  const fields = readProjectForm(form);
  if (typeof fields === "string") return { error: fields };

  const supabase = await createClient();
  const { data, error } = await supabase.from("projects").insert(fields).select("id").single();
  if (error) {
    if (error.code === "PGRST205" || error.code === "42P01") return { error: "The database isn't set up yet." };
    return { error: "Couldn't save the project. Please try again." };
  }
  revalidatePath("/", "layout");
  return { savedName: fields.name, savedId: data.id };
}

export async function updateProject(_: ProjectFormState, form: FormData): Promise<ProjectFormState> {
  const id = String(form.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { error: "Project not found." };
  const fields = readProjectForm(form);
  if (typeof fields === "string") return { error: fields };

  const supabase = await createClient();
  // Row-level security only lets the owner update their own project.
  const { data, error } = await supabase
    .from("projects")
    .update({ ...fields, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select("id");
  if (error) return { error: "Couldn't save your changes. Please try again." };
  if (!data?.length) return { error: "Project not found." };
  revalidatePath("/", "layout");
  redirect(`/projects/${id}?saved=1`);
}

export async function deleteProject(id: string) {
  const supabase = await createClient();
  await supabase.from("projects").delete().eq("id", id);
  revalidatePath("/", "layout");
}
