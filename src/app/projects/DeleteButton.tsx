"use client";

import { useTransition } from "react";
import { deleteProject } from "@/app/actions/projects";

export default function DeleteButton({ id, name }: { id: string; name: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      disabled={pending}
      onClick={() => confirm(`Delete “${name}”?`) && start(() => deleteProject(id))}
      className="text-sm text-red-600 disabled:opacity-50"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
