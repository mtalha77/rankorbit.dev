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

          {!reduceMotion ? (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 hidden mix-blend-soft-light opacity-0 transition-opacity duration-500 xl:block xl:group-hover:opacity-100"
              style={{ background: glareBackground }}
            />
          ) : null}
        </div>
      </motion.article>

      {/* Desk nameplate: a tilted engraved plate standing on a base in front of the portrait. */}
      <div
        className="pointer-events-none relative z-10 mx-auto -mt-5 w-[96%] [perspective:520px] sm:-mt-6"
      >
        <div
          className="relative origin-bottom rounded-[0.55rem] border border-white/15 bg-gradient-to-b from-[#343A40] via-[#15191C] to-[#07090A] px-2.5 py-2 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-10px_18px_-10px_rgba(5,255,133,0.35),0_10px_18px_-8px_rgba(0,0,0,0.75)] [transform:rotateX(24deg)] sm:px-3 sm:py-2.5"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[0.55rem] bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.14)_45%,transparent_58%)]"
          />
          <span className="relative block text-balance font-sans text-[0.6rem] leading-[1.25] font-bold tracking-[0.14em] text-[#EAFBF2] uppercase [text-shadow:0_1px_0_rgba(0,0,0,0.9),0_0_10px_rgba(5,255,133,0.35)] sm:text-[0.68rem]">
            {member.role}
          </span>
          <span
            aria-hidden
            className="relative mx-auto mt-1.5 block h-[2px] w-8 rounded-full bg-[#05FF85] shadow-[0_0_8px_rgba(5,255,133,0.9)]"
          />
        </div>
        {/* base the plate stands on */}
        <div
          aria-hidden
          className="mx-auto -mt-[3px] h-[7px] w-[92%] rounded-b-[0.5rem] rounded-t-[2px] bg-gradient-to-b from-[#2A2F33] to-[#050607] shadow-[0_14px_16px_-6px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.18)]"
        />
      </div>
    </div>
  );
}
