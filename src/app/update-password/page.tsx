"use client";

import { useActionState } from "react";
import { updatePassword } from "@/app/actions/auth";
import { AuthCard, buttonClass, FormNotice, inputClass } from "@/components/AuthCard";

export default function UpdatePasswordPage() {
  const [state, action, pending] = useActionState(updatePassword, undefined);
  return (
    <AuthCard title="Choose a new password">
      <form action={action} className="grid gap-4">
        <label className="text-sm font-medium">New password
          <input name="password" type="password" autoComplete="new-password" minLength={8} required className={inputClass} />
        </label>
        <label className="text-sm font-medium">Repeat new password
          <input name="confirm" type="password" autoComplete="new-password" minLength={8} required className={inputClass} />
        </label>
        <FormNotice state={state} />
        <button disabled={pending} className={buttonClass}>{pending ? "Saving…" : "Save password"}</button>
      </form>
    </AuthCard>
  );
}
