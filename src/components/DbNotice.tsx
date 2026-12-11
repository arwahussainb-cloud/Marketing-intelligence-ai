import type { ProjectsResult } from "@/lib/projects";

export default function DbNotice({ result }: { result: ProjectsResult }) {
  if (result.ok) return null;
  return (
    <div role="alert" className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
      {result.reason === "db-not-set-up"
        ? "The database isn't set up yet — the setup script still needs to be run in Supabase."
        : "Couldn't load your projects. Please refresh the page."}
    </div>
  );
}
