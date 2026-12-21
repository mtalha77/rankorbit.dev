"use client";

import { useEffect, useRef } from "react";
import { HoldToConfirm } from "@/components/motion/HoldToConfirm";

type DeleteConfirmCardProps = {
  title: string;
  pending?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteConfirmCard({
  title,
  pending = false,
  onCancel,
  onConfirm,
}: DeleteConfirmCardProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    cancelRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !pending) onCancel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onCancel, pending]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 px-4 backdrop-blur-[2px]"
      role="presentation"
      onClick={() => {
        if (!pending) onCancel();
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-blog-title"
        aria-describedby="delete-blog-desc"
        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#141414] p-6 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)] sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 inline-flex size-11 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 text-red-400">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="M19 6l-1 14H6L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
          </svg>
        </div>

        <h2
          id="delete-blog-title"
          className="font-heading text-xl font-bold tracking-tight text-white"
        >
          Delete blog?
        </h2>
        <p
          id="delete-blog-desc"
          className="mt-2 text-sm leading-relaxed text-white/55"
        >
          This will permanently remove{" "}
          <span className="font-medium text-white">“{title}”</span>. You can’t
          undo this.
        </p>

        <div className="mt-7 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            disabled={pending}
            onClick={onCancel}
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/5 hover:text-white disabled:opacity-50"
          >
            Cancel
          </button>
          <HoldToConfirm
            label={pending ? "Deleting…" : "Hold to delete"}
            doneLabel="Deleting…"
            disabled={pending}
            onConfirm={onConfirm}
            className="rounded-full border border-red-500/40 bg-red-500/15 px-5 py-2.5 text-sm font-semibold text-red-300 transition hover:border-red-400/50 hover:text-red-200 disabled:opacity-50"
          />
        </div>
      </div>
    </div>
  );
}
