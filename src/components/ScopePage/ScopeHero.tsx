"use client";

import Link from "next/link";
import {
  Award,
  ClipboardList,
  Layers,
  Monitor,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";
import { SCOPE_PAGE } from "@/components/ScopePage/content";
import { easeOutExpo, sectionPaddingX } from "@/lib/design";

type Milestone = {
  id: string;
  label: string;
  metric: string;
  description: string;
  Icon: LucideIcon;
  glow: string;
  fill: string;
  /** Optional Tailwind color classes for light/dark hex fill via currentColor. */
  fillClass?: string;
  iconClass: string;
  pinClass: string;
  copyClass: string;
};

/** Desktop pin positions — do not change. */
const MILESTONES: readonly Milestone[] = [
  {
    id: "01",
    label: "Step 01",
    metric: "What are you building?",
    description:
      "Pick the product type that fits best. We'll build the stack and timeline around it.",
    Icon: Award,
    glow: "rgba(5, 255, 133, 0.4)",
    fill: "#05FF85",
    iconClass: "text-[#0C1013]",
    pinClass: "left-[18%] top-[76%]",
    copyClass: "left-[21%] top-[70%] text-left",
  },
  {
    id: "02",
    label: "Step 02",
    metric: "Which features do you need?",
    description:
      "Select everything that applies. We'll fine-tune the list together on the call.",
    Icon: ClipboardList,
    glow: "rgba(4, 155, 86, 0.4)",
    fill: "#049B56",
    fillClass: "text-[#049B56] dark:text-[#05FF85]",
    iconClass: "text-white dark:text-[#0C1013]",
    pinClass: "left-[33%] top-[40%]",
    copyClass: "left-[36%] top-[34%] text-left",
  },
  {
    id: "03",
    label: "Step 03",
    metric: "Expected scale at launch?",
    description:
      "Be honest about day-one users, because they shape the architecture.",
    Icon: Layers,
    glow: "rgba(5, 255, 133, 0.4)",
    fill: "#05FF85",
    iconClass: "text-[#0C1013]",
    pinClass: "left-[60%] top-[60%]",
    copyClass: "left-[63%] top-[54%] text-left",
  },
  {
    id: "04",
    label: "Step 04",
    metric: "What's your timeline pressure?",
    description: "Speed or polish? We'll size the build to suit.",
    Icon: Monitor,
    glow: "rgba(4, 155, 86, 0.4)",
    fill: "#049B56",
    fillClass: "text-[#049B56] dark:text-[#05FF85]",
    iconClass: "text-white dark:text-[#0C1013]",
    pinClass: "left-[78%] top-[30%]",
    copyClass: "left-[81%] top-[24%] text-left",
  },
];

/** Mobile pin positions — zigzag U-turns, enter left → exit top-right. */
const MOBILE_MILESTONES: readonly Milestone[] = [
  {
    ...MILESTONES[0],
    pinClass: "left-[24%] top-[76%]",
    copyClass: "left-[30%] top-[66%] text-left",
  },
  {
    ...MILESTONES[1],
    pinClass: "left-[28%] top-[38%]",
    copyClass: "left-[34%] top-[28%] text-left",
  },
  {
    ...MILESTONES[2],
    pinClass: "left-[65%] top-[60%]",
    copyClass: "left-[71%] top-[50%] text-left",
  },
  {
    ...MILESTONES[3],
    pinClass: "left-[66%] top-[10%]",
    copyClass: "right-[40%] top-0 text-right",
  },
];

function HexPin({
  Icon,
  fill,
  fillClass,
  glow,
  iconClass,
  size = "desktop",
}: {
  Icon: LucideIcon;
  fill: string;
  fillClass?: string;
  glow: string;
  iconClass: string;
  size?: "mobile" | "desktop";
}) {
  const shell =
    size === "mobile"
      ? "size-8"
      : "size-14 lg:size-[4.25rem]";
  const icon =
    size === "mobile" ? "size-3.5" : "size-6 lg:size-7";

  return (
    <span
      className={`relative inline-flex items-center justify-center ${shell}`}
      style={{ filter: `drop-shadow(0 0 12px ${glow})` }}
    >
      <svg
        viewBox="0 0 80 90"
        className={`absolute inset-0 size-full ${fillClass ?? ""}`}
        aria-hidden
      >
        <path
          d="M40 2 L74 22 L74 68 L40 88 L6 68 L6 22 Z"
          fill={fillClass ? "currentColor" : fill}
        />
      </svg>
      <Icon
        aria-hidden
        className={`relative z-10 ${icon} ${iconClass}`}
        strokeWidth={1.75}
      />
    </span>
  );
}

function WindingRoad({
  className,
  slim = false,
  reduceMotion = false,
}: {
  className?: string;
  slim?: boolean;
  reduceMotion?: boolean;
}) {
  // Mobile: exit top-right. Desktop: same route, exit a bit lower.
  const d = slim
    ? "M -40 480 C 80 470, 160 450, 200 400 C 250 320, 180 280, 280 270 C 420 255, 560 310, 720 290 C 860 272, 920 220, 840 180 C 740 130, 820 90, 980 70 C 1100 55, 1160 40, 1240 25"
    : "M -40 480 C 80 470, 160 450, 200 400 C 250 320, 180 280, 280 270 C 420 255, 560 310, 720 290 C 860 272, 920 220, 840 180 C 740 145, 820 120, 980 105 C 1100 95, 1160 90, 1280 85";

  const maskId = useId().replace(/:/g, "");
  const drawTransition = {
    duration: reduceMotion ? 0 : 1.65,
    ease: easeOutExpo,
    delay: reduceMotion ? 0 : 0.2,
  } as const;

  return (
    <svg
      viewBox="0 0 1200 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      preserveAspectRatio="none"
    >
      <defs>
        {/* Solid stroke mask so the dotted line can draw without losing dash pattern */}
        <mask
          id={`scope-road-dash-${maskId}`}
          maskUnits="userSpaceOnUse"
        >
          <motion.path
            d={d}
            stroke="white"
            strokeWidth={slim ? 8 : 12}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            vectorEffect={slim ? "non-scaling-stroke" : undefined}
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={drawTransition}
          />
        </mask>
      </defs>

      <motion.path
        d={d}
        stroke="#94928E"
        strokeWidth={slim ? 22 : 78}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect={slim ? "non-scaling-stroke" : undefined}
        className="dark:stroke-[#1c1c1c]"
        initial={reduceMotion ? false : { pathLength: 0, opacity: 0.35 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={drawTransition}
      />
      <path
        d={d}
        stroke="white"
        strokeWidth={slim ? 2 : 3}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={slim ? "10 10" : "18 16"}
        vectorEffect={slim ? "non-scaling-stroke" : undefined}
        className="opacity-95 dark:opacity-70"
        mask={`url(#scope-road-dash-${maskId})`}
      />
    </svg>
  );
}

function RoadMilestones({
  items,
  size,
  reduceMotion = false,
}: {
  items: readonly Milestone[];
  size: "mobile" | "desktop";
  reduceMotion?: boolean;
}) {
  const copyMax =
    size === "mobile" ? "max-w-[5.75rem]" : "max-w-[11.5rem]";
  const labelClass =
    size === "mobile"
      ? "text-[0.625rem]"
      : "text-base lg:text-lg";
  const metricClass =
    size === "mobile" ? "text-[0.5625rem]" : "text-sm";
  const descClass =
    size === "mobile"
      ? "mt-0.5 text-[0.5rem] leading-snug"
      : "mt-1.5 text-xs leading-relaxed lg:text-sm";

  return (
    <>
      {items.map((m, index) => (
        <div key={m.id}>
          <motion.div
            className={`pointer-events-none absolute z-20 ${copyMax} ${m.copyClass}`}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.55,
              ease: easeOutExpo,
              delay: reduceMotion ? 0 : 0.85 + index * 0.14,
            }}
          >
            <p
              className={`font-sans font-bold tracking-tight text-black dark:text-white ${labelClass}`}
            >
              {m.label}
            </p>
            <p
              className={`mt-0.5 font-sans font-semibold text-[#049B56] dark:text-[#05FF85] ${metricClass}`}
            >
              {m.metric}
            </p>
            <p
              className={`font-sans text-black dark:text-white ${descClass}`}
            >
              {m.description}
            </p>
          </motion.div>
          <motion.div
            className={`pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 ${m.pinClass}`}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              ease: easeOutExpo,
              delay: reduceMotion ? 0 : 0.75 + index * 0.14,
            }}
          >
            <HexPin
              Icon={m.Icon}
              fill={m.fill}
              fillClass={m.fillClass}
              glow={m.glow}
              iconClass={m.iconClass}
              size={size}
            />
          </motion.div>
        </div>
      ))}
    </>
  );
}

/** Scope hero — winding-road process, Rank Orbit palette + copy. */
export function ScopeHero() {
  const { hero } = SCOPE_PAGE;
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="scope-page-hero-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] pt-[5.75rem] pb-12 dark:bg-[#0a0a0a] sm:pt-[6.25rem] sm:pb-16 md:pb-24 md:pt-[7rem]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 opacity-[0.35] dark:opacity-[0.2] [background-size:48px_48px] [background-image:linear-gradient(rgba(12,16,19,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(12,16,19,0.04)_1px,transparent_1px)] dark:[background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)]" />
      </div>

      {/* Desktop road + milestones */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[28%] z-0 hidden md:block">
        <WindingRoad
          className="h-full w-full"
          reduceMotion={!!reduceMotion}
        />
        <RoadMilestones
          items={MILESTONES}
          size="desktop"
          reduceMotion={!!reduceMotion}
        />
      </div>

      <div
        className={`pointer-events-none relative z-10 mx-auto w-full max-w-[100rem] md:min-h-[min(72vh,40rem)] lg:min-h-[min(76vh,46rem)] ${sectionPaddingX.portfolio}`}
      >
        <motion.div
          className="pointer-events-auto relative z-30 max-w-lg lg:max-w-xl"
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.1,
                delayChildren: reduceMotion ? 0 : 0.05,
              },
            },
          }}
        >
          <motion.h1
            id="scope-page-hero-heading"
            className="max-w-3xl font-sans text-[clamp(2.25rem,5.5vw,3.75rem)] font-bold leading-[1.08] tracking-[0.02em] text-[#0C1013] dark:text-white"
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: easeOutExpo },
              },
            }}
          >
            Scope Your{" "}
            <span className="text-[#049B56] dark:text-[#05FF85]">Product</span>
          </motion.h1>

          <motion.div
            aria-hidden
            className="mt-5 h-1 w-14 origin-left rounded-full bg-[#05FF85] sm:mt-6 sm:w-16"
            variants={{
              hidden: { opacity: 0, scaleX: 0 },
              show: {
                opacity: 1,
                scaleX: 1,
                transition: { duration: 0.55, ease: easeOutExpo },
              },
            }}
          />

          <motion.p
            className="mt-5 max-w-md font-sans text-base leading-[1.65] tracking-[-0.01em] text-[#757472] dark:text-zinc-400 sm:text-lg"
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6, ease: easeOutExpo },
              },
            }}
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col items-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:justify-start sm:gap-4"
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: easeOutExpo },
              },
            }}
          >
            <Link
              href={hero.primaryCta.href}
              className="cssbuttons-io inline-flex h-12 w-full max-w-[280px] items-center justify-center px-7 text-[16px] font-semibold leading-none tracking-[-0.01em] sm:h-14 sm:w-auto sm:min-w-[168px] sm:px-8 sm:text-[17px]"
            >
              <span>{hero.primaryCta.label}</span>
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex h-12 w-full max-w-[280px] items-center justify-center rounded-full border border-zinc-300 bg-white px-7 text-[16px] font-medium tracking-[-0.01em] text-[#22211F] transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#049B56]/45 dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:border-[#05FF85]/50 sm:h-14 sm:w-auto sm:min-w-[168px] sm:px-8 sm:text-[17px]"
            >
              {hero.secondaryCta.label}
            </Link>
          </motion.div>
        </motion.div>

        {/* Mobile: full-bleed slim road + small steps under CTAs */}
        <div className="relative mt-8 h-[min(52vh,22rem)] w-screen max-w-[100vw] -translate-x-1/2 left-1/2 overflow-hidden sm:mt-10 sm:h-[min(48vh,24rem)] md:hidden">
          <WindingRoad
            className="absolute inset-0 h-full w-full"
            slim
            reduceMotion={!!reduceMotion}
          />
          <RoadMilestones
            items={MOBILE_MILESTONES}
            size="mobile"
            reduceMotion={!!reduceMotion}
          />
        </div>
      </div>
    </section>
  );
}
