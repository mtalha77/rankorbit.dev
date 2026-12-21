"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Velocity tilt: the card tilts in the direction the pointer is moving, harder the faster
 * it moves, and settles flat when the pointer stops or leaves.
 */
export function VelocityTilt({
  children,
  className = "",
  max = 10,
}: {
  children: ReactNode;
  className?: string;
  /** Largest tilt in degrees. */
  max?: number;
}) {
  const reduce = useReducedMotion();
  const last = useRef<{ x: number; y: number; t: number } | null>(null);
  const settle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 160, damping: 14 });
  const ry = useSpring(useMotionValue(0), { stiffness: 160, damping: 14 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const now = performance.now();
    const prev = last.current;
    last.current = { x: e.clientX, y: e.clientY, t: now };
    if (!prev) return;
    const dt = Math.max(now - prev.t, 8);
    const vx = (e.clientX - prev.x) / dt; // px per ms
    const vy = (e.clientY - prev.y) / dt;
    const clamp = (v: number) => Math.max(-max, Math.min(max, v));
    ry.set(clamp(vx * 6));
    rx.set(clamp(-vy * 6));
    if (settle.current) clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      rx.set(0);
      ry.set(0);
    }, 120);
  };
  const reset = () => {
    last.current = null;
    rx.set(0);
    ry.set(0);
  };

  return (
    <div data-no-tilt className={className} style={{ perspective: "900px" }} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div className="h-full" style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
    </div>
  );
}
