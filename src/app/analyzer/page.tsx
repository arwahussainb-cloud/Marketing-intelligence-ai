"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { saveProject } from "@/lib/projects";

const INDUSTRIES = [
  "Real estate", "E-commerce", "Retail", "Fashion", "Beauty & skincare", "Restaurants",
  "Professional services", "Marketing agency", "Startup", "Other",
];

const input = "mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base outline-none focus:border-zinc-900 sm:text-sm";

function validUrl(v: string) {
  if (!v) return true;
  try {
    const u = new URL(v.startsWith("http") ? v : `https://${v}`);
    return u.hostname.includes(".");
  } catch {
    return false;
  }
}

export default function Analyzer() {
  const [error, setError] = useState<string | null>(null);
  const [savedName, setSavedName] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const data = {
      name: get("name"), website: get("website"), instagram: get("instagram"),
      industry: get("industry"), location: get("location"), description: get("description"),
    };
    if (!data.name) return setError("Please enter the business name.");
    if (!data.industry) return setError("Please choose an industry.");
    if (!validUrl(data.website)) return setError("The website address doesn't look valid.");
    if (data.instagram && !/instagram\.com\/|^@?[\w.]+$/.test(data.instagram))
      return setError("Enter an Instagram profile link or @handle.");
    setError(null);
    saveProject(data);
    setSavedName(data.name);
    e.currentTarget.reset();
  }

  return (
    <>
      <PageHeader title="Business Analyzer" subtitle="Add a business once. Every module will reuse these details." />

      <div className="mb-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
        <strong>Beta:</strong> saving projects works now (stored in this browser only, until accounts are connected).
        The AI analysis itself is built in Phase 2.
      </div>

      {savedName && (
        <div className="mb-6 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" role="status">
          “{savedName}” saved. <Link href="/projects" className="font-medium underline">View saved projects</Link>
        </div>
      )}

      <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:grid-cols-2" noValidate>
        <label className="text-sm font-medium sm:col-span-2">Business name *
          <input name="name" className={input} placeholder="e.g. Skyline Realty" autoComplete="organization" />
        </label>
        <label className="text-sm font-medium">Website
          <input name="website" className={input} placeholder="example.com" inputMode="url" autoCapitalize="none" />
        </label>
        <label className="text-sm font-medium">Instagram profile
          <input name="instagram" className={input} placeholder="@handle or link" autoCapitalize="none" />
        </label>
        <label className="text-sm font-medium">Industry *
          <select name="industry" className={input} defaultValue="">
            <option value="" disabled>Choose…</option>
            {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">Location
          <input name="location" className={input} placeholder="City, country" />
        </label>
        <label className="text-sm font-medium sm:col-span-2">Products or services
          <textarea name="description" rows={4} className={input} placeholder="What does the business sell, and to whom?" />
        </label>
        {error && <p className="text-sm text-red-600 sm:col-span-2" role="alert">{error}</p>}
        <button type="submit" className="rounded-lg bg-zinc-900 px-4 py-3 text-sm font-medium text-white sm:col-span-2 sm:justify-self-start">
          Save project
        </button>
      </form>
    </>
  );
}
