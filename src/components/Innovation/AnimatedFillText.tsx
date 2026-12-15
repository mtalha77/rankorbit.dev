"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  useCallback,
  useEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";

const HOVER_EASE = [0.22, 1, 0.36, 1] as const;
const MAGNET_RADIUS = 160;
const MAGNET_PULL = 0.22;
const MAGNET_ROTATE = 0.045;

type AnimatedFillTextProps = {
  children: ReactNode;
  fillColor: string;
  outlineColor: string;
  /** 0 = empty, 1 = fully filled — driven by scroll */
  fillProgress: MotionValue<number>;
  className?: string;
};

type MagneticLetterProps = {
  char: string;
  index: number;
  fillColor: string;
  outlineColor: string;
  clipPath: MotionValue<string>;
  hoverOpacity: MotionValue<number>;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  active: MotionValue<number>;
  reduceMotion: boolean | null;
};

function MagneticLetter({
  char,
  index,
  fillColor,
  outlineColor,
  clipPath,
  hoverOpacity,
  pointerX,
  pointerY,
  active,
  reduceMotion,
}: MagneticLetterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotate = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 280, damping: 22, mass: 0.55 });
  const y = useSpring(rawY, { stiffness: 280, damping: 22, mass: 0.55 });
  const rotate = useSpring(rawRotate, {
    stiffness: 260,
    damping: 20,
    mass: 0.55,
  });

  useEffect(() => {
    if (reduceMotion) return;

    const update = () => {
      const el = ref.current;
      if (!el) return;

      if (active.get() < 0.5) {
        rawX.set(0);
        rawY.set(0);
        rawRotate.set(0);
        return;
      }

      // Use layout offsets (ignore live transforms) so pull doesn't feedback.
      const parent = el.offsetParent;
      if (!(parent instanceof HTMLElement)) return;
      const parentRect = parent.getBoundingClientRect();
      const cx = parentRect.left + el.offsetLeft + el.offsetWidth / 2;
      const cy = parentRect.top + el.offsetTop + el.offsetHeight / 2;
      const dx = pointerX.get() - cx;
      const dy = pointerY.get() - cy;
      const dist = Math.hypot(dx, dy);
      const strength = Math.max(0, 1 - dist / MAGNET_RADIUS);

      rawX.set(dx * MAGNET_PULL * strength);
      rawY.set(dy * MAGNET_PULL * strength);
      rawRotate.set(dx * MAGNET_ROTATE * strength);
    };

    const unsubs = [
      pointerX.on("change", update),
      pointerY.on("change", update),
      active.on("change", update),
    ];

    return () => unsubs.forEach((u) => u());
  }, [active, pointerX, pointerY, rawRotate, rawX, rawY, reduceMotion]);

  return (
    <motion.span
      ref={ref}
      aria-hidden
      className="relative inline-block"
      style={{ x, y, rotate, zIndex: 10 + index }}
    >
      <span
        className="block select-none"
        style={{
          color: "transparent",
          WebkitTextStroke: `1.85px ${outlineColor}`,
        }}
      >
        {char}
      </span>
      <motion.span
        className="pointer-events-none absolute inset-0 block select-none"
        style={{ color: fillColor, clipPath }}
      >
        {char}
      </motion.span>
      <motion.span
        className="pointer-events-none absolute inset-0 block select-none"
        style={{ color: fillColor, opacity: hoverOpacity }}
      >
        {char}
      </motion.span>
    </motion.span>
  );
}

/**
 * Hollow outlined word + scroll fill.
 * Hover: Magnetic Drift (letters lean toward the cursor).
 */
export function AnimatedFillText({
  children,
  fillColor,
  outlineColor,
  fillProgress,
  className = "",
}: AnimatedFillTextProps) {
  const reduceMotion = useReducedMotion();
  const hoverOpacity = useMotionValue(0);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const active = useMotionValue(0);

  const label = typeof children === "string" ? children : String(children);
  const letters = Array.from(label);

  const clipPath = useTransform(fillProgress, (v) => {
    const amount = reduceMotion ? 1 : Math.min(1, Math.max(0, v));
    return `inset(${(1 - amount) * 100}% 0 0 0)`;
  });

  const onMove = useCallback(
    (event: ReactMouseEvent<HTMLSpanElement>) => {
      if (reduceMotion) return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    },
    [pointerX, pointerY, reduceMotion],
  );

  return (
    <motion.span
      className={`relative inline-block cursor-default will-change-transform ${className}`}
      initial={false}
      onMouseMove={onMove}
      onHoverStart={() => {
        active.set(1);
        if (reduceMotion) return;
        animate(hoverOpacity, 1, { duration: 0.35, ease: HOVER_EASE });
      }}
      onHoverEnd={() => {
        active.set(0);
        if (reduceMotion) return;
        animate(hoverOpacity, 0, { duration: 0.3, ease: HOVER_EASE });
      }}
    >
      <span className="relative inline-flex items-baseline" aria-hidden>
        {letters.map((char, index) => (
          <MagneticLetter
            key={`${char}-${index}`}
            char={char}
            index={index}
            fillColor={fillColor}
            outlineColor={outlineColor}
            clipPath={clipPath}
            hoverOpacity={hoverOpacity}
            pointerX={pointerX}
            pointerY={pointerY}
            active={active}
            reduceMotion={reduceMotion}
          />
        ))}
      </span>

      <span className="sr-only">{label}</span>
    </motion.span>
  );
}
