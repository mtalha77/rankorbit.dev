"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import { useRef, type MouseEvent } from "react";
import type { TeamMember } from "@/components/Team/team-content";

type TeamMemberCardProps = {
  member: TeamMember;
  className?: string;
};

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const TILT_MAX = 10;

/**
 * Portrait card with a designation label (no name / quote captions).
 */
export function TeamMemberCard({ member, className = "" }: TeamMemberCardProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawGlareX = useMotionValue(50);
  const rawGlareY = useMotionValue(50);
  const rotateX = useSpring(rawY, { stiffness: 180, damping: 24, mass: 0.7 });
  const rotateY = useSpring(rawX, { stiffness: 180, damping: 24, mass: 0.7 });
  const glareX = useSpring(rawGlareX, { stiffness: 140, damping: 26 });
  const glareY = useSpring(rawGlareY, { stiffness: 140, damping: 26 });

  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), transparent 55%)`;

  const onMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rawX.set((px - 0.5) * 2 * TILT_MAX);
    rawY.set((0.5 - py) * 2 * TILT_MAX);
    rawGlareX.set(px * 100);
    rawGlareY.set(py * 100);
  };

  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawGlareX.set(50);
    rawGlareY.set(50);
  };

  return (
    <div
      className={["[perspective:900px]", className].filter(Boolean).join(" ")}
    >
      <motion.article
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className={[
          "group relative w-full overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem]",
          `transition-[box-shadow] duration-[700ms] ${ease}`,
          "shadow-[0_28px_55px_-18px_rgba(12,16,19,0.32),0_0_0_1px_rgba(0,195,109,0.22)]",
          "dark:shadow-[0_28px_55px_-18px_rgba(0,0,0,0.7),0_0_0_1px_rgba(5,255,133,0.18)]",
          "xl:shadow-[0_12px_40px_rgba(0,0,0,0.08)]",
          "xl:hover:shadow-[0_28px_55px_-18px_rgba(12,16,19,0.32),0_0_0_1px_rgba(0,195,109,0.22)]",
          "dark:xl:hover:shadow-[0_28px_55px_-18px_rgba(0,0,0,0.7),0_0_0_1px_rgba(5,255,133,0.18)]",
          "will-change-transform",
        ].join(" ")}
      >
        <div
          className="relative aspect-[220/290] w-full overflow-hidden bg-white dark:bg-white"
          style={{ transform: "translateZ(18px)" }}
        >
          <Image
            src={member.imageSrc}
            alt={member.imageAlt}
            fill
            sizes="(max-width: 1279px) 45vw, 220px"
            className={`object-cover object-center transition-transform duration-[900ms] ${ease} scale-[1.03] xl:scale-100 xl:group-hover:scale-[1.03]`}
            priority={member.featured}
          />

          <p className="pointer-events-none absolute inset-x-2 bottom-2 z-10 rounded-full bg-[#0C1013]/85 px-3 py-1.5 text-center font-sans text-[0.6875rem] font-medium leading-tight tracking-[-0.01em] text-white backdrop-blur-sm sm:text-[0.75rem]">
            {member.role}
          </p>

          {!reduceMotion ? (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 hidden mix-blend-soft-light opacity-0 transition-opacity duration-500 xl:block xl:group-hover:opacity-100"
              style={{ background: glareBackground }}
            />
          ) : null}
        </div>
      </motion.article>
    </div>
  );
}
