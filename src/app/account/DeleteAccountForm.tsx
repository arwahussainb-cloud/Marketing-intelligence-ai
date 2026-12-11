"use client";

import { useActionState, useState } from "react";
import { deleteAccount } from "@/app/actions/auth";

const input = "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base outline-none focus:border-red-600 sm:text-sm";

export default function DeleteAccountForm() {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(deleteAccount, undefined);

  if (!open) {
    return <button onClick={() => setOpen(true)} className="rounded-lg border border-red-300 px-3 py-2 font-medium text-red-700">Delete my account…</button>;
  }
  return (
    <form action={action} className="grid gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
      <p className="text-red-800">
        <strong>This can&apos;t be undone.</strong> Your account, projects, analyses and prospect lists will be permanently deleted.
        Download your data first if you want a copy.
      </p>
      <label className="font-medium">Type DELETE to confirm
        <input name="confirm" autoCapitalize="characters" autoComplete="off" className={input} />
      </label>
      <label className="font-medium">Your password
        <input name="password" type="password" autoComplete="current-password" className={input} />
      </label>
      {state?.error && <p role="alert" className="text-red-700">{state.error}</p>}
      <div className="flex items-center gap-4">
        <button disabled={pending} className="rounded-lg bg-red-600 px-4 py-2.5 font-medium text-white disabled:opacity-50">
          {pending ? "Deleting…" : "Permanently delete account"}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="text-zinc-600 underline">Cancel</button>
      </div>
    </form>
  );
}
