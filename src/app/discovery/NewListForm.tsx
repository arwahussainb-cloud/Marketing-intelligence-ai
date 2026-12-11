"use client";

import { useActionState } from "react";
import { createList } from "@/app/actions/prospects";

const input = "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base outline-none focus:border-zinc-900 sm:text-sm";

export default function NewListForm({ projects }: { projects: { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState(createList, undefined);
  return (
    <form action={action} className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:grid-cols-2">
      <h2 className="font-semibold sm:col-span-2">New prospect list</h2>
      <label className="text-sm font-medium">List name *
        <input name="name" maxLength={120} className={input} placeholder="e.g. Mumbai interior designers" />
      </label>
      <label className="text-sm font-medium">For project
        <select name="project_id" className={input} defaultValue="">
          <option value="">Not linked</option>
          {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </label>
      <label className="text-sm font-medium sm:col-span-2">Description
        <input name="description" maxLength={1000} className={input} placeholder="Who belongs on this list?" />
      </label>
      {state?.error && <p role="alert" className="text-sm text-red-600 sm:col-span-2">{state.error}</p>}
      <button disabled={pending} className="rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white disabled:opacity-50 sm:col-span-2 sm:justify-self-start">
        {pending ? "Creating…" : "Create list"}
      </button>
    </form>
  );
}
