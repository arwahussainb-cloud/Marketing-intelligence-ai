"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signUp } from "@/app/actions/auth";
import { AuthCard, buttonClass, FormNotice, inputClass } from "@/components/AuthCard";

export default function SignupPage() {
  const [state, action, pending] = useActionState(signUp, undefined);
  return (
    <AuthCard title="Create your account" subtitle="Start on the free plan. No card needed.">
      <form action={action} className="grid gap-4">
        <label className="text-sm font-medium">Email
          <input name="email" type="email" autoComplete="email" required className={inputClass} />
        </label>
        <label className="text-sm font-medium">Password
          <input name="password" type="password" autoComplete="new-password" minLength={8} required className={inputClass} />
          <span className="mt-1 block text-xs font-normal text-zinc-400">At least 8 characters.</span>
        </label>
        <FormNotice state={state} />
        <button disabled={pending} className={buttonClass}>{pending ? "Creating account…" : "Create account"}</button>
        <p className="text-center text-xs text-zinc-400">
          By creating an account you agree to how we handle data in our <Link href="/privacy" className="underline">privacy notice</Link>.
        </p>
        <p className="text-center text-sm text-zinc-500">
          Already have an account? <Link href="/login" className="font-medium text-zinc-900 underline">Sign in</Link>
        </p>
      </form>
    </AuthCard>
  );
}
