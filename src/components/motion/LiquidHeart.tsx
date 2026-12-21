"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId, useState, useSyncExternalStore } from "react";

/**
 * Liquid heart: tapping fills the heart from the bottom with a wavy liquid, with a small
 * burst. The choice is remembered on this device only; no counts are shown or sent.
 */
// Liked state lives in localStorage; this tiny store lets React read it without a hydration mismatch.
const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function readLiked(key: string) {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}
function writeLiked(key: string, value: boolean) {
  try {
    if (value) localStorage.setItem(key, "1");
    else localStorage.removeItem(key);
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((cb) => cb());
}

export function LiquidHeart({ storageKey, label = "I found this useful" }: { storageKey: string; label?: string }) {
  const reduce = useReducedMotion();
  const clipId = useId();
  const liked = useSyncExternalStore(subscribe, () => readLiked(storageKey), () => false);
  const [burst, setBurst] = useState(0);

  const toggle = () => {
    const next = !liked;
    if (next) setBurst((b) => b + 1);
    writeLiked(storageKey, next);
  };

  const heart = "M12 21s-7.5-4.6-10-9.3C.4 8.4 2.3 4.5 6 4.5c2.2 0 3.6 1.2 4.5 2.6l1.5 2 1.5-2c.9-1.4 2.3-2.6 4.5-2.6 3.7 0 5.6 3.9 4 7.2C19.5 16.4 12 21 12 21z";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={liked}
      className="group inline-flex items-center gap-3 rounded-full border border-zinc-300 px-5 py-2.5 font-sans text-sm font-medium text-zinc-700 transition hover:border-[#049B56] dark:border-white/15 dark:text-zinc-200 dark:hover:border-[#05FF85]"
    >
      <span className="relative inline-flex size-7 items-center justify-center">
        <motion.svg viewBox="0 0 24 24" className="size-7 overflow-visible" animate={liked && !reduce ? { scale: [1, 1.25, 0.95, 1] } : { scale: 1 }} transition={{ duration: 0.5 }} key={burst} aria-hidden>
          <defs>
            <clipPath id={clipId}>
              <path d={heart} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <motion.g initial={false} animate={{ y: liked ? 0 : 24 }} transition={{ duration: reduce ? 0 : 0.9, ease: [0.3, 0.8, 0.3, 1] }}>
              <path fill="#05FF85" d="M-6 4 Q 0 1 6 4 T 18 4 T 30 4 V 30 H -6 Z">
                {!reduce ? (
                  <animateTransform attributeName="transform" type="translate" values="0 0; -12 0; 0 0" dur="2.4s" repeatCount="indefinite" />
                ) : null}
              </path>
            </motion.g>
          </g>
          <path d={heart} fill="none" stroke="currentColor" strokeWidth="1.6" className={liked ? "text-[#049B56] dark:text-[#05FF85]" : ""} />
        </motion.svg>
        {liked && !reduce
          ? [0, 1, 2, 3, 4, 5].map((i) => (
              <motion.span
                key={`${burst}-${i}`}
                aria-hidden
                className="absolute size-1.5 rounded-full bg-[#05FF85]"
                initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                animate={{ opacity: 0, x: Math.cos((i / 6) * Math.PI * 2) * 22, y: Math.sin((i / 6) * Math.PI * 2) * 22, scale: 0.4 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            ))
          : null}
      </span>
      <span>{liked ? "Thanks for the feedback" : label}</span>
    </button>
  );
}
