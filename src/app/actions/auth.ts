"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type FormState = { error?: string; message?: string } | undefined;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function siteUrl() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}`;
}

/** Only allow redirects within this site. */
function safeNext(v: FormDataEntryValue | null) {
  const s = String(v ?? "/");
  return s.startsWith("/") && !s.startsWith("//") ? s : "/";
}

export async function signUp(_: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!EMAIL_RE.test(email)) return { error: "Please enter a valid email address." };
  if (password.length < 8) return { error: "Password must be at least 8 characters." };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${await siteUrl()}/auth/confirm?next=/` },
  });
  if (error) return { error: error.message };
  if (data.session) redirect("/"); // email confirmation turned off
  return { message: `We sent a confirmation link to ${email}. Open it on this device to finish signing up.` };
}

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "Please enter your email and password." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.code === "email_not_confirmed") return { error: "Please confirm your email first — check your inbox." };
    return { error: "Incorrect email or password." };
  }
  redirect(safeNext(form.get("next")));
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function requestPasswordReset(_: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim();
  if (!EMAIL_RE.test(email)) return { error: "Please enter a valid email address." };
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await siteUrl()}/auth/confirm?next=/update-password`,
  });
  if (error) return { error: error.message };
  // Same message whether or not the account exists, so emails can't be discovered.
  return { message: "If an account exists for that email, a reset link is on its way." };
}

export async function updatePassword(_: FormState, form: FormData): Promise<FormState> {
  const password = String(form.get("password") ?? "");
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  if (password !== String(form.get("confirm") ?? "")) return { error: "The two passwords don't match." };
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: error.message };
  redirect("/?password=updated");
}

export async function deleteAccount(_: FormState, form: FormData): Promise<FormState> {
  if (String(form.get("confirm") ?? "").trim() !== "DELETE") return { error: "Type DELETE (in capitals) to confirm." };
  const password = String(form.get("password") ?? "");
  if (!password) return { error: "Please enter your password." };

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user?.email) return { error: "Please sign in again." };

  // Re-check the password so a borrowed, already-open phone can't delete the account.
  const check = await supabase.auth.signInWithPassword({ email: data.user.email, password });
  if (check.error) return { error: "Incorrect password." };

  const { error } = await supabase.rpc("delete_my_account");
  if (error) {
    return { error: error.code === "PGRST202" ? "Account deletion isn't set up yet." : "Couldn't delete the account. Please try again." };
  }
  await supabase.auth.signOut({ scope: "local" }).catch(() => {});
  redirect("/login?deleted=1");
}
