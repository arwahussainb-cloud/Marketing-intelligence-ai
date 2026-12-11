import Link from "next/link";
import { signOut } from "@/app/actions/auth";
import PageHeader from "@/components/PageHeader";
import DeleteAccountForm from "./DeleteAccountForm";
import { getUsage } from "@/lib/analyses";
import { PLAN_LIMITS, type Plan } from "@/lib/plans";
import { getUser } from "@/lib/supabase/server";

export default async function AccountPage() {
  const [user, usage] = await Promise.all([getUser(), getUsage()]);
  const current = PLAN_LIMITS[usage.plan];

  return (
    <>
      <PageHeader title="Account & Billing" subtitle="Your plan, usage and sign-in details." />

      <section className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm">
        <h2 className="font-semibold">Your account</h2>
        <dl className="mt-3 grid gap-2">
          <div className="flex justify-between gap-4"><dt className="text-zinc-500">Email</dt><dd className="break-all text-right">{user?.email}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-zinc-500">Plan</dt><dd>{current.label}{usage.isAdmin && " · Admin"}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-zinc-500">Member since</dt><dd>{user ? new Date(user.created_at).toLocaleDateString("en-IN") : "–"}</dd></div>
        </dl>
        <div className="mt-4 flex flex-wrap gap-3 border-t border-zinc-100 pt-4">
          <Link href="/update-password" className="rounded-lg border border-zinc-300 px-3 py-2 font-medium">Change password</Link>
          <form action={signOut}><button className="rounded-lg border border-zinc-300 px-3 py-2 font-medium">Sign out</button></form>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 text-sm">
        <h2 className="font-semibold">Usage this month</h2>
        <p className="mt-2 text-zinc-600">
          AI business analyses: <strong className="text-zinc-900">{usage.used}</strong>
          {usage.limit === null ? " (admin — no limit)" : ` of ${usage.limit}`}
        </p>
        {usage.limit !== null && (
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-100" aria-hidden>
            <div className="h-full bg-zinc-900" style={{ width: `${Math.min(100, (usage.used / usage.limit) * 100)}%` }} />
          </div>
        )}
        <p className="mt-2 text-xs text-zinc-400">Resets on the 1st of each month. Other modules will be counted here as they launch.</p>
      </section>

      <section className="mt-6">
        <h2 className="mb-1 font-semibold">Plans</h2>
        <p className="mb-4 text-sm text-amber-700">Payments aren&apos;t switched on yet (planned for Phase 4). Prices are proposals and nothing can be charged.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {(Object.keys(PLAN_LIMITS) as Plan[]).map((key) => {
            const p = PLAN_LIMITS[key];
            const isCurrent = key === usage.plan;
            return (
              <article key={key} className={`rounded-2xl border bg-white p-5 text-sm ${isCurrent ? "border-zinc-900" : "border-zinc-200"}`}>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-semibold">{p.label}</h3>
                  {isCurrent && <span className="rounded-full bg-zinc-900 px-2 py-0.5 text-[11px] font-medium text-white">Current</span>}
                </div>
                <p className="mt-1 text-2xl font-semibold tabular-nums">₹{p.priceInr.toLocaleString("en-IN")}<span className="text-sm font-normal text-zinc-500">/month</span></p>
                <ul className="mt-3 space-y-1 text-zinc-600">
                  <li>{p.analysesPerMonth} AI analyses / month</li>
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                {!isCurrent && <p className="mt-4 rounded-lg bg-zinc-50 px-3 py-2 text-center text-xs text-zinc-500">Upgrades available in Phase 4</p>}
              </article>
            );
          })}
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 text-sm">
        <h2 className="font-semibold">Billing history</h2>
        <p className="mt-2 text-zinc-500">No payments yet.</p>
      </section>

      <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-5 text-sm">
        <h2 className="font-semibold">Privacy &amp; your data</h2>
        <p className="mt-2 text-zinc-600">
          Your projects and research are private to your account. Read the <Link href="/privacy" className="underline">privacy notice</Link>.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {/* Plain link so the browser downloads the file */}
          <a href="/api/account/export" download className="rounded-lg border border-zinc-300 px-3 py-2 font-medium">Download my data</a>
        </div>
        <div className="mt-4 border-t border-zinc-100 pt-4">
          <DeleteAccountForm />
        </div>
      </section>
    </>
  );
}
