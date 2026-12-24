import { useEffect, useState } from "react";
import { AlertTriangle, X } from "lucide-react";

let pendingConfirmation = null;

export function confirmDelete(message = "Are you sure you want to delete this record?") {
  return new Promise((resolve) => {
    if (pendingConfirmation) pendingConfirmation(false);
    pendingConfirmation = resolve;
    window.dispatchEvent(new CustomEvent("app:confirm-delete", { detail: { message } }));
  });
}

export default function ConfirmDeleteModal() {
  const [request, setRequest] = useState(null);

  useEffect(() => {
    const openModal = (event) => setRequest(event.detail || {});
    window.addEventListener("app:confirm-delete", openModal);
    return () => window.removeEventListener("app:confirm-delete", openModal);
  }, []);

  const close = (confirmed) => {
    const resolve = pendingConfirmation;
    pendingConfirmation = null;
    setRequest(null);
    resolve?.(confirmed);
  };

  useEffect(() => {
    if (!request) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") close(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [request]);

  if (!request) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/55 p-4" role="dialog" aria-modal="true" aria-labelledby="confirm-delete-title">
      <div className="w-full max-w-md border border-[var(--app-border)] bg-[var(--app-bg)] text-[var(--app-heading)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--app-border)] p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center bg-red-500/10 text-red-600"><AlertTriangle size={21} /></span>
            <h2 id="confirm-delete-title" className="text-lg font-bold">Confirm Delete</h2>
          </div>
          <button type="button" onClick={() => close(false)} aria-label="Close" className="text-[var(--app-muted)] hover:text-[var(--app-heading)]"><X size={20} /></button>
        </div>
        <div className="p-5">
          <p className="text-sm text-[var(--app-muted)]">{request.message || "Are you sure you want to delete this record?"}</p>
          <p className="mt-3 text-xs text-red-500">This action cannot be undone.</p>
        </div>
        <div className="flex justify-end gap-3 border-t border-[var(--app-border)] p-5">
          <button type="button" onClick={() => close(false)} className="global-btn">Cancel</button>
          <button type="button" onClick={() => close(true)} className="global-btn bg-red-600 text-white hover:bg-red-700">Delete</button>
        </div>
      </div>
    </div>
  );
}
