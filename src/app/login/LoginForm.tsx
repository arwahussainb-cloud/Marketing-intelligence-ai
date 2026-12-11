"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn } from "@/app/actions/auth";
import { buttonClass, FormNotice, inputClass } from "@/components/AuthCard";

export default function LoginForm({ next, linkError }: { next: string; linkError: boolean }) {
  const [state, action, pending] = useActionState(signIn, linkError ? { error: "That link is invalid or has expired. Please try again." } : undefined);
  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="next" value={next} />
      <label className="text-sm font-medium">Email
        <input name="email" type="email" autoComplete="email" required className={inputClass} />
      </label>
      <label className="text-sm font-medium">Password
        <input name="password" type="password" autoComplete="current-password" required className={inputClass} />
      </label>
      <FormNotice state={state} />
      <button disabled={pending} className={buttonClass}>{pending ? "Signing in…" : "Sign in"}</button>
      <div className="flex justify-between text-sm">
        <Link href="/forgot-password" className="text-zinc-500 underline">Forgot password?</Link>
        <Link href="/signup" className="font-medium underline">Create account</Link>
      </div>
    </form>
  );
}
