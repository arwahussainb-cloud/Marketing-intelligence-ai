"use client";

import { useTransition } from "react";
import { deleteList, deleteProspect } from "@/app/actions/prospects";

export function DeleteProspectButton({ id, name }: { id: string; name: string }) {
  const [pending, start] = useTransition();
  return (
    <button disabled={pending} onClick={() => confirm(`Remove “${name}” from this list?`) && start(() => deleteProspect(id))} className="text-sm text-red-600 disabled:opacity-50">
      {pending ? "Removing…" : "Remove"}
    </button>
  );
}

export function DeleteListButton({ id, name }: { id: string; name: string }) {
  const [pending, start] = useTransition();
  return (
    <button disabled={pending} onClick={() => confirm(`Delete the list “${name}” and all its prospects?`) && start(() => deleteList(id))} className="text-sm text-red-600 disabled:opacity-50">
      {pending ? "Deleting…" : "Delete list"}
    </button>
  );
}
