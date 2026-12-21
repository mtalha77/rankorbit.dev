"use client";

import { animate, motion, useMotionValue, useReducedMotion, type AnimationPlaybackControls } from "framer-motion";
import { useRef, useState } from "react";

/**
 * Hold to confirm: a destructive action only fires after the button is held down until
 * its fill completes. Releasing early drains the fill. Keyboard: hold Space or Enter.
 */
export function HoldToConfirm({
  label,
  holdingLabel = "Keep holding…",
  doneLabel,
  onConfirm,
  disabled = false,
  duration = 1.2,
  className = "",
}: {
  label: string;
  holdingLabel?: string;
  doneLabel?: string;
  onConfirm: () => void;
  disabled?: boolean;
  /** Seconds the button must be held. */
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const fill = useMotionValue(0);
  const anim = useRef<AnimationPlaybackControls | null>(null);
  const [holding, setHolding] = useState(false);
  const [done, setDone] = useState(false);

  const start = () => {
    if (disabled || done) return;
    setHolding(true);
    anim.current?.stop();
    anim.current = animate(fill, 1, {
      duration: (1 - fill.get()) * (reduce ? 0.6 : duration),
      ease: "linear",
      // onComplete runs only when the fill reaches the end, never when it is stopped early.
      onComplete: () => {
        setDone(true);
        setHolding(false);
        onConfirm();
      },
    });
  };
  const cancel = () => {
    if (done) return;
    setHolding(false);
    anim.current?.stop();
    anim.current = animate(fill, 0, { duration: 0.25, ease: "easeOut" });
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          start();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") cancel();
      }}
      aria-label={`${label} (press and hold to confirm)`}
      className={`relative overflow-hidden select-none touch-none ${className}`}
    >
      <motion.span aria-hidden style={{ scaleX: fill, originX: 0 }} className="absolute inset-0 bg-red-500/45" />
      <span className="relative z-10">{done && doneLabel ? doneLabel : holding ? holdingLabel : label}</span>
    </button>
  );
}
