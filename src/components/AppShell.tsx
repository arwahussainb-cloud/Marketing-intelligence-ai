"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "@/app/actions/auth";
import { MOBILE_TABS, NAV_ITEMS } from "@/lib/nav";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function StatusDot({ status }: { status: string }) {
  if (status === "ready") return null;
  return (
    <span className="ml-auto rounded-full bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
      {status === "partial" ? "Beta" : "Soon"}
    </span>
  );
}

export default function AppShell({ children, userEmail }: { children: React.ReactNode; userEmail: string | null }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Signed-out pages (login, sign-up, password reset) get no app navigation.
  if (!userEmail) return <main className="min-h-dvh bg-zinc-50 px-4 py-6">{children}</main>;

  const account = (
    <div className="border-t border-zinc-200 pt-3 text-sm">
      <p className="truncate px-3 text-zinc-500" title={userEmail}>{userEmail}</p>
      <form action={signOut}>
        <button className="mt-1 w-full rounded-lg px-3 py-2 text-left text-zinc-600 hover:bg-zinc-100">Sign out</button>
      </form>
    </div>
  );

  const nav = (
    <nav className="flex flex-col gap-0.5">
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={() => setMenuOpen(false)}
          className={`flex items-center rounded-lg px-3 py-2 text-sm transition-colors ${
            isActive(pathname, item.href)
              ? "bg-zinc-900 text-white"
              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
          }`}
        >
          {item.label}
          <StatusDot status={item.status} />
        </Link>
      ))}
    </nav>
  );

  const brand = (
    <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-zinc-900">
      <span className="grid h-7 w-7 place-items-center rounded-lg bg-zinc-900 text-xs text-white">MI</span>
      Marketing Intelligence
    </Link>
  );

  return (
    <div className="min-h-dvh bg-zinc-50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col gap-6 border-r border-zinc-200 bg-white p-4 lg:flex">
        {brand}
        {nav}
        <div className="mt-auto">{account}</div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
        {brand}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label="Open menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="rounded-lg border border-zinc-200 px-3 py-1.5 text-sm text-zinc-700"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>
      {menuOpen && (
        <div className="fixed inset-x-0 top-[57px] z-20 border-b border-zinc-200 bg-white p-3 shadow-lg lg:hidden">
          {nav}
          <div className="mt-2">{account}</div>
        </div>
      )}

      <main className="px-4 pb-28 pt-6 sm:px-6 lg:ml-64 lg:px-10 lg:pb-12 lg:pt-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>

      {/* Mobile bottom tabs */}
      <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-zinc-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
        {MOBILE_TABS.map((href) => {
          const item = NAV_ITEMS.find((n) => n.href === href)!;
          return (
            <Link
              key={href}
              href={href}
              className={`py-3 text-center text-xs font-medium ${
                isActive(pathname, href) ? "text-zinc-900" : "text-zinc-400"
              }`}
            >
              {item.short}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
