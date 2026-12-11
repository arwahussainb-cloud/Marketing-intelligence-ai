import Link from "next/link";
import PageHeader from "./PageHeader";
import { NAV_ITEMS } from "@/lib/nav";

// Shown for modules not built yet, so no screen pretends to work.
export default function ComingSoon({ href, outputs }: { href: string; outputs: string[] }) {
  const item = NAV_ITEMS.find((n) => n.href === href)!;
  return (
    <>
      <PageHeader title={item.label} subtitle={item.description} />
      <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6">
        <span className="inline-block rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
          Not built yet · planned for Phase {item.phase}
        </span>
        <p className="mt-4 text-sm text-zinc-600">When ready, this module will produce:</p>
        <ul className="mt-3 grid gap-2 text-sm text-zinc-800 sm:grid-cols-2">
          {outputs.map((o) => (
            <li key={o} className="rounded-lg bg-zinc-50 px-3 py-2">{o}</li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-zinc-500">
          It will reuse the business you enter in the{" "}
          <Link href="/analyzer" className="font-medium text-zinc-900 underline">Business Analyzer</Link>, so
          you never type the same details twice.
        </p>
      </div>
    </>
  );
}
