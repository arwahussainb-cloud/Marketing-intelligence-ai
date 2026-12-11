"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { addProspect } from "@/app/actions/prospects";

const input = "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base outline-none focus:border-zinc-900 sm:text-sm";

export default function AddProspectForm({ listId }: { listId: string }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(addProspect, undefined);
  const formRef = useRef<HTMLFormElement>(null);
  const today = new Date().toISOString().slice(0, 10);
  useEffect(() => {
    if (state?.ok) formRef.current?.reset();
  }, [state]);

  if (!open) {
    return (
      <div>
        <button onClick={() => setOpen(true)} className="rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white">+ Add prospect</button>
        {state?.ok && <p role="status" className="mt-2 text-sm text-emerald-700">Prospect saved.</p>}
      </div>
    );
  }

  return (
    <form ref={formRef} action={action} className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:grid-cols-2" noValidate>
      <input type="hidden" name="list_id" value={listId} />
      <div className="sm:col-span-2">
        <h2 className="font-semibold">Add a prospect</h2>
        <p className="mt-1 text-xs text-zinc-500">Only add real businesses and <strong>public business</strong> contact details (e.g. from their website or a business directory). Always include where you found them.</p>
      </div>
      <label className="text-sm font-medium">Business or prospect name *
        <input name="name" maxLength={200} className={input} />
      </label>
      <label className="text-sm font-medium">Website
        <input name="website" inputMode="url" autoCapitalize="none" className={input} placeholder="example.com" />
      </label>
      <label className="text-sm font-medium">Public business email
        <input name="contact_email" type="email" autoCapitalize="none" className={input} />
      </label>
      <label className="text-sm font-medium">Public business phone
        <input name="contact_phone" type="tel" className={input} />
      </label>
      <label className="text-sm font-medium">Location
        <input name="location" maxLength={200} className={input} placeholder="City, country" />
      </label>
      <label className="text-sm font-medium">Industry
        <input name="industry" maxLength={200} className={input} />
      </label>
      <label className="text-sm font-medium sm:col-span-2">Why they match your ideal customer
        <textarea name="match_reason" rows={2} maxLength={2000} className={input} />
      </label>
      <label className="text-sm font-medium sm:col-span-2">Source link * <span className="font-normal text-zinc-400">(where you found this information)</span>
        <input name="source_url" inputMode="url" autoCapitalize="none" className={input} placeholder="https://…" />
      </label>
      <label className="text-sm font-medium">Research date
        <input name="research_date" type="date" defaultValue={today} className={input} />
      </label>
      <label className="text-sm font-medium">Confidence they&apos;re a good fit
        <select name="confidence" defaultValue="medium" className={input}>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </label>
      <label className="text-sm font-medium sm:col-span-2">Notes
        <textarea name="notes" rows={2} maxLength={2000} className={input} />
      </label>
      {state?.error && <p role="alert" className="text-sm text-red-600 sm:col-span-2">{state.error}</p>}
      {state?.ok && <p role="status" className="text-sm text-emerald-700 sm:col-span-2">Prospect saved. Add another, or close the form.</p>}
      <div className="flex items-center gap-4 sm:col-span-2">
        <button disabled={pending} className="rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white disabled:opacity-50">{pending ? "Saving…" : "Save prospect"}</button>
        <button type="button" onClick={() => setOpen(false)} className="text-sm text-zinc-500 underline">Close</button>
      </div>
    </form>
  );
}
