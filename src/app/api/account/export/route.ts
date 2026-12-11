import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Download everything stored about the signed-in user (row-level security limits every query to their own rows).
export async function GET() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  const user = auth.user;
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });

  const [profile, projects, analyses, lists, prospects] = await Promise.all([
    supabase.from("profiles").select("*").maybeSingle(),
    supabase.from("projects").select("*").order("created_at"),
    supabase.from("analyses").select("*").order("created_at"),
    supabase.from("prospect_lists").select("*").order("created_at"),
    supabase.from("prospects").select("*").order("created_at"),
  ]);

  const body = {
    exported_at: new Date().toISOString(),
    account: { id: user.id, email: user.email, created_at: user.created_at, last_sign_in_at: user.last_sign_in_at },
    profile: profile.data ?? null,
    projects: projects.data ?? [],
    analyses: analyses.data ?? [],
    prospect_lists: lists.data ?? [],
    prospects: prospects.data ?? [],
  };

  return new NextResponse(JSON.stringify(body, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="marketing-intelligence-data-${new Date().toISOString().slice(0, 10)}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
