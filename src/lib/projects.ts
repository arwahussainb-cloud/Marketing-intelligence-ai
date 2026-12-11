"use client";

import { useSyncExternalStore } from "react";

// TEMPORARY storage: projects are kept in this browser only (localStorage).
// This is replaced by the Supabase database once accounts are connected.

export type BusinessProject = {
  id: string;
  name: string;
  website: string;
  instagram: string;
  industry: string;
  location: string;
  description: string;
  createdAt: string;
};

const KEY = "mi.projects.v1";

export function loadProjects(): BusinessProject[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveProject(p: Omit<BusinessProject, "id" | "createdAt">): BusinessProject {
  const project: BusinessProject = {
    ...p,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const all = [project, ...loadProjects()];
  window.localStorage.setItem(KEY, JSON.stringify(all));
  notifyProjectsChanged();
  return project;
}

export function deleteProject(id: string) {
  const all = loadProjects().filter((p) => p.id !== id);
  window.localStorage.setItem(KEY, JSON.stringify(all));
  notifyProjectsChanged();
}

// React hook: re-reads storage whenever a project is saved or deleted.

const listeners = new Set<() => void>();
let cache: { raw: string | null; value: BusinessProject[] } = { raw: null, value: [] };

function snapshot(): BusinessProject[] {
  const raw = window.localStorage.getItem(KEY);
  if (raw !== cache.raw) cache = { raw, value: loadProjects() };
  return cache.value;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

export function notifyProjectsChanged() {
  listeners.forEach((l) => l());
}

/** Returns null during server render, then the list of projects. */
export function useProjects(): BusinessProject[] | null {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}
