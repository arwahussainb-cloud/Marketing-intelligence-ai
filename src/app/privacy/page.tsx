import Link from "next/link";

export const metadata = { title: "Privacy notice · Marketing Intelligence AI" };

// DRAFT: written to describe how the app actually works today. Have it reviewed by a lawyer before launch.
export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl space-y-5 py-4 text-sm leading-relaxed text-zinc-700">
      <Link href="/" className="text-zinc-500 underline">← Back</Link>
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Privacy notice</h1>
      <p className="rounded-lg bg-amber-50 p-3 text-amber-800">Draft — last updated 11 December 2026. To be reviewed before paid launch.</p>

      <section>
        <h2 className="font-semibold text-zinc-900">What we collect</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Your email address and an encrypted password, to run your account.</li>
          <li>The business projects, prospect lists and notes you enter.</li>
          <li>AI analysis results and usage counts, to show your reports and apply plan limits.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-semibold text-zinc-900">How it is used</h2>
        <p className="mt-2">Only to provide the service to you. We do not sell your data or use it for advertising. Your projects and research are private to your account — other customers cannot see them.</p>
      </section>

      <section>
        <h2 className="font-semibold text-zinc-900">Service providers</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Supabase — database and sign-in (data stored in the Mumbai region).</li>
          <li>Vercel — website hosting.</li>
          <li>Anthropic (Claude) — when you run an AI analysis, the business details you entered and public web information are sent for processing.</li>
        </ul>
      </section>

      <section>
        <h2 className="font-semibold text-zinc-900">Prospect information</h2>
        <p className="mt-2">The app is designed for publicly available business information only. Please do not store private personal data about individuals.</p>
      </section>

      <section>
        <h2 className="font-semibold text-zinc-900">Your choices</h2>
        <p className="mt-2">From <strong>Account &amp; Billing → Privacy &amp; your data</strong> you can download all your data or permanently delete your account at any time.</p>
      </section>
    </article>
  );
}
