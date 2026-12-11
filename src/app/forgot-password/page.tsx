"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset } from "@/app/actions/auth";
import { AuthCard, buttonClass, FormNotice, inputClass } from "@/components/AuthCard";

export default function ForgotPasswordPage() {
  const [state, action, pending] = useActionState(requestPasswordReset, undefined);
  return (
    <AuthCard title="Reset your password" subtitle="We'll email you a link to choose a new one.">
      <form action={action} className="grid gap-4">
        <label className="text-sm font-medium">Email
          <input name="email" type="email" autoComplete="email" required className={inputClass} />
        </label>
        <FormNotice state={state} />
        <button disabled={pending} className={buttonClass}>{pending ? "Sending…" : "Send reset link"}</button>
        <Link href="/login" className="text-center text-sm text-zinc-500 underline">Back to sign in</Link>
      </form>
    </AuthCard>
  );
}
