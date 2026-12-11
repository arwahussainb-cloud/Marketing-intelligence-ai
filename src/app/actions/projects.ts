"use server";

import { revalidatePath } from "next/cache";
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

export async function createProject(_: ProjectFormState, form: FormData): Promise<ProjectFormState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const name = get("name");
  const industry = get("industry");
  const website = normaliseUrl(get("website"));
  const instagram = normaliseInstagram(get("instagram"));
  const description = get("description");

  if (!name) return { error: "Please enter the business name." };
  if (name.length > 200) return { error: "Business name is too long." };
  if (!INDUSTRIES.includes(industry)) return { error: "Please choose an industry." };
  if (website === false) return { error: "The website address doesn't look valid." };
  if (instagram === false) return { error: "Enter an Instagram profile link or @handle." };
  if (description.length > 5000) return { error: "Description is too long (max 5,000 characters)." };

  const supabase = await createClient();
  const { data, error } = await supabase.from("projects").insert({
    name, industry, website, instagram,
    location: get("location") || null,
    description: description || null,
  }).select("id").single();
  if (error) {
    if (error.code === "PGRST205" || error.code === "42P01") return { error: "The database isn't set up yet." };
    return { error: "Couldn't save the project. Please try again." };
  }
  revalidatePath("/", "layout");
  return { savedName: name, savedId: data.id };
}

export async function deleteProject(id: string) {
  const supabase = await createClient();
  await supabase.from("projects").delete().eq("id", id);
  revalidatePath("/", "layout");
}
