"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { createProject, updateProject } from "@/app/actions/projects";
import { INDUSTRIES } from "@/lib/industries";
import type { BusinessProject } from "@/lib/projects";

const input = "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base outline-none focus:border-zinc-900 sm:text-sm";

/** Shared form: creates a project, or edits one when `project` is given. */
export default function ProjectForm({ project }: { project?: BusinessProject }) {
  const editing = !!project;
  const [state, action, pending] = useActionState(editing ? updateProject : createProject, undefined);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!editing && state?.savedName) formRef.current?.reset();
  }, [state, editing]);

  return (
    <>
      {state?.savedName && (
        <div className="mb-6 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" role="status">
          “{state.savedName}” saved.{" "}
          <Link href={state.savedId ? `/projects/${state.savedId}` : "/projects"} className="font-medium underline">Open project →</Link>
        </div>
      )}
      {/* key makes the fields show the latest saved values after an edit */}
      <form key={project?.id ?? "new"} ref={formRef} action={action} className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:grid-cols-2" noValidate>
        {editing && <input type="hidden" name="id" value={project.id} />}
        <label className="text-sm font-medium sm:col-span-2">Business name *
          <input name="name" defaultValue={project?.name} className={input} placeholder="e.g. Skyline Realty" autoComplete="organization" maxLength={200} />
        </label>
        <label className="text-sm font-medium">Website
          <input name="website" defaultValue={project?.website ?? ""} className={input} placeholder="example.com" inputMode="url" autoCapitalize="none" />
        </label>
        <label className="text-sm font-medium">Instagram profile
          <input name="instagram" defaultValue={project?.instagram ?? ""} className={input} placeholder="@handle or link" autoCapitalize="none" />
        </label>
        <label className="text-sm font-medium">Industry *
          <select name="industry" className={input} defaultValue={project?.industry ?? ""}>
            <option value="" disabled>Choose…</option>
            {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">Location
          <input name="location" defaultValue={project?.location ?? ""} className={input} placeholder="City, country" maxLength={200} />
        </label>
        <label className="text-sm font-medium sm:col-span-2">Products or services
          <textarea name="description" defaultValue={project?.description ?? ""} rows={4} maxLength={5000} className={input} placeholder="What does the business sell, and to whom?" />
        </label>
        {state?.error && <p className="text-sm text-red-600 sm:col-span-2" role="alert">{state.error}</p>}
        <div className="flex items-center gap-4 sm:col-span-2">
          <button type="submit" disabled={pending} className="rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white disabled:opacity-50">
            {pending ? "Saving…" : editing ? "Save changes" : "Save project"}
          </button>
          {editing && <Link href={`/projects/${project.id}`} className="text-sm text-zinc-500 underline">Cancel</Link>}
        </div>
      </form>
    </>
  );
}
