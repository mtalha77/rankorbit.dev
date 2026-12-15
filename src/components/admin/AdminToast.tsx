"use client";

import { useEffect } from "react";

export type AdminToastTone = "success" | "error";

export type AdminToastState = {
  tone: AdminToastTone;
  message: string;
} | null;

type AdminToastProps = {
  toast: AdminToastState;
  onClose: () => void;
  durationMs?: number;
};

export function AdminToast({
  toast,
  onClose,
  durationMs = 3200,
}: AdminToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timer);
  }, [toast, onClose, durationMs]);

  if (!toast) return null;

  const isSuccess = toast.tone === "success";

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-4 z-[90] flex justify-center px-4 sm:inset-x-auto sm:right-6 sm:left-auto sm:justify-end"
      role="status"
      aria-live="polite"
    >
      <div
        className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.85)] sm:w-[22rem] ${
          isSuccess
            ? "border-emerald-500/30 bg-[#141414] text-emerald-200"
            : "border-red-500/30 bg-[#141414] text-red-200"
        }`}
      >
        <span
          className={`mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full ${
            isSuccess
              ? "bg-emerald-500/15 text-emerald-300"
              : "bg-red-500/15 text-red-300"
          }`}
          aria-hidden
        >
          {isSuccess ? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          )}
        </span>

        <div className="min-w-0 flex-1 pt-0.5">
          <p className="text-sm font-semibold text-white">
            {isSuccess ? "Success" : "Something went wrong"}
          </p>
          <p className="mt-0.5 text-sm text-white/60">{toast.message}</p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1 text-white/40 transition hover:bg-white/5 hover:text-white"
          aria-label="Dismiss"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
