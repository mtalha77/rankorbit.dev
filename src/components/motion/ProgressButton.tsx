"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Button to progress: on submit the button narrows into a progress bar that fills while the
 * request runs, then turns into a check when it succeeds.
 */
export function ProgressButton({
  state,
  children,
  className = "",
  doneLabel = "Sent",
}: {
  state: "idle" | "sending" | "done";
  children: ReactNode;
  className?: string;
  doneLabel?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      type="submit"
      disabled={state !== "idle"}
      layout={!reduce}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      aria-live="polite"
      className={`relative overflow-hidden ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {state === "idle" ? (
          <motion.span key="idle" className="relative z-10 inline-flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
            {children}
          </motion.span>
        ) : state === "sending" ? (
          <motion.span key="sending" className="relative z-10 flex w-40 items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <span className="sr-only">Sending</span>
            <span className="relative h-1.5 w-full overflow-hidden rounded-full bg-current/20">
              <motion.span
                className="absolute inset-y-0 left-0 rounded-full bg-[#05FF85]"
                initial={{ width: "0%" }}
                animate={{ width: "90%" }}
                transition={{ duration: reduce ? 0 : 4, ease: [0.1, 0.7, 0.3, 1] }}
              />
            </span>
          </motion.span>
        ) : (
          <motion.span key="done" className="relative z-10 inline-flex items-center gap-2 text-[#049B56] dark:text-[#05FF85]" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <motion.path d="M5 12l5 5L20 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4 }} />
            </svg>
            {doneLabel}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
