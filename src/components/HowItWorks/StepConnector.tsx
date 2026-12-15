"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
} from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {
  HOW_IT_WORKS_STEPS,
  type HowItWorksStep,
} from "@/components/HowItWorks/how-it-works-data";
const INACTIVE_NODE_FILL = "#0D1F26";
const INACTIVE_NODE_NUMBER = "#ACB8B8";

/** Bright greens — dark / night mode. */
const CLOCK_ARC_DARK = {
  from: "#D8F6E6",
  midSoft: "#9AF5C4",
  mid: "#5ECC7C",
  strong: "#05FF85",
  deep: "#04E885",
} as const;

const CLOCK_NODE_DARK = {
  highlight: "#C8F5DC",
  mid: "#86E6B6",
  fill: "#05FF85",
  deep: "#04E885",
} as const;

/** Slightly deeper greens — light / day mode only. */
const CLOCK_ARC_LIGHT = {
  from: "#C5EBD8",
  midSoft: "#6AD4A0",
  mid: "#2FA85F",
  strong: "#04B865",
  deep: "#039A54",
} as const;

const CLOCK_NODE_LIGHT = {
  highlight: "#A8E0C4",
  mid: "#5BC890",
  fill: "#04B865",
  deep: "#039A54",
} as const;

const CLOCK_TITLE_GREEN_DARK = "#05FF85";
const CLOCK_TITLE_GREEN_LIGHT = "#04B865";

/** Nodes: 10:30, 1:30, 4:30, 7:30 (SVG angles from +x). */
const NODE_ANGLES = [-135, -45, 45, 135] as const;

const CX = 200;
const CY = 200;
const R = 148;
const OUTER_RING_R = R + 18;
const INNER_RING_R = R - 6;
const ARC_R = (OUTER_RING_R + INNER_RING_R) / 2;
const ARC_STROKE = OUTER_RING_R - INNER_RING_R;

/** Soft shared motion for center labels / node fill */
const DIAL_EASE = [0.22, 1, 0.36, 1] as const;
/** Spring for arrow / arc — continuous, no hard stops mid-sweep */
const DIAL_SPRING = {
  type: "spring" as const,
  stiffness: 52,
  damping: 18,
  mass: 1.05,
};
/** Mobile: lower stiffness + higher damping = silkier, less bounce */
const DIAL_SPRING_MOBILE = {
  type: "spring" as const,
  stiffness: 34,
  damping: 24,
  mass: 1.15,
};

type StepConnectorProps = {
  /** Unique suffix so mobile + desktop SVGs do not clash on gradient ids. */
  instanceId?: string;
  /** Active step index 0–3 — drives arc end, arrow, node, center label. */
  activeIndex?: number;
};

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CX + radius * Math.cos(rad),
    y: CY + radius * Math.sin(rad),
  };
}

/** Full track 01 → 04 (always the same path; pathLength scrubs progress). */
function fullProgressArcPath() {
  const start = polar(NODE_ANGLES[0], ARC_R);
  const end = polar(NODE_ANGLES[NODE_ANGLES.length - 1]!, ARC_R);
  // 270° clockwise → large-arc = 1, sweep = 1
  return `M ${start.x} ${start.y} A ${ARC_R} ${ARC_R} 0 1 1 ${end.x} ${end.y}`;
}

/** Arrow geometry aimed at `angleDeg` around the dial. */
function arrowGeometry(angleDeg: number) {
  const arrowStart = polar(angleDeg, 36);
  const arrowEnd = polar(angleDeg, R - 34);
  const arrowHeadSize = 11;
  const arrowRad = (angleDeg * Math.PI) / 180;
  return {
    arrowStart,
    arrowEnd,
    tip: arrowEnd,
    left: {
      x: arrowEnd.x - arrowHeadSize * Math.cos(arrowRad - 0.6),
      y: arrowEnd.y - arrowHeadSize * Math.sin(arrowRad - 0.6),
    },
    right: {
      x: arrowEnd.x - arrowHeadSize * Math.cos(arrowRad + 0.6),
      y: arrowEnd.y - arrowHeadSize * Math.sin(arrowRad + 0.6),
    },
  };
}

/**
 * Central dial — arc + arrow scrub smoothly with `activeIndex`.
 */
export function StepConnector({
  instanceId = "default",
  activeIndex = 0,
}: StepConnectorProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 1279px)").matches
      : false,
  );
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1279px)");
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const isDark = mounted && resolvedTheme === "dark";

  const CLOCK_ARC = isDark ? CLOCK_ARC_DARK : CLOCK_ARC_LIGHT;
  const CLOCK_NODE = isDark ? CLOCK_NODE_DARK : CLOCK_NODE_LIGHT;
  const CLOCK_TITLE_GREEN = isDark
    ? CLOCK_TITLE_GREEN_DARK
    : CLOCK_TITLE_GREEN_LIGHT;
  const dialSpring = isCompact ? DIAL_SPRING_MOBILE : DIAL_SPRING;

  const safeIndex = Math.min(
    HOW_IT_WORKS_STEPS.length - 1,
    Math.max(0, activeIndex),
  );
  const activeStep = HOW_IT_WORKS_STEPS[safeIndex] as HowItWorksStep;
  const endAngle = NODE_ANGLES[safeIndex] ?? NODE_ANGLES[0];
  const gradientId = `how-it-works-arc-${instanceId}`;
  const nodeGradientId = `how-it-works-node-${instanceId}`;
  const glowId = `how-it-works-glow-${instanceId}`;

  const fullArc = fullProgressArcPath();
  const arcStart = polar(NODE_ANGLES[0], ARC_R);
  const arcEnd = polar(NODE_ANGLES[NODE_ANGLES.length - 1]!, ARC_R);

  // Smooth arrow angle (SVG rotate transforms are unreliable in Motion)
  const angleMV = useMotionValue(endAngle);
  const [liveAngle, setLiveAngle] = useState(endAngle);
  useMotionValueEvent(angleMV, "change", setLiveAngle);
  useEffect(() => {
    const controls = animate(angleMV, endAngle, dialSpring);
    return () => controls.stop();
  }, [angleMV, endAngle, dialSpring]);
  const arrow = arrowGeometry(liveAngle);

  // 01 = no arc; 02/03/04 = 1/3, 2/3, full along the fixed track
  const arcProgress = safeIndex / (HOW_IT_WORKS_STEPS.length - 1);

  const ticks = Array.from({ length: 60 }, (_, i) => {
    const angle = -90 + i * 6;
    const isMajor = i % 15 === 0;
    const isMedium = i % 5 === 0 && !isMajor;
    const outerR = R + (isMajor ? 16 : isMedium ? 11 : 8);
    const innerR = R + 2;
    return {
      outer: polar(angle, outerR),
      inner: polar(angle, innerR),
      isMajor,
      isMedium,
      i,
    };
  });

  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[min(22rem,86vw)] items-center justify-center sm:max-w-[min(26rem,78vw)] md:max-w-[min(30rem,62vw)] xl:max-w-[36rem] 2xl:max-w-[38rem]"
      aria-hidden
    >
      <svg
        viewBox="0 0 400 400"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1={arcStart.x}
            y1={arcStart.y}
            x2={arcEnd.x}
            y2={arcEnd.y}
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={CLOCK_ARC.from} />
            <stop offset="0.28" stopColor={CLOCK_ARC.midSoft} />
            <stop offset="0.55" stopColor={CLOCK_ARC.mid} />
            <stop offset="0.8" stopColor={CLOCK_ARC.strong} />
            <stop offset="1" stopColor={CLOCK_ARC.deep} />
          </linearGradient>
          <radialGradient id={nodeGradientId} cx="32%" cy="28%" r="72%">
            <stop stopColor={CLOCK_NODE.highlight} />
            <stop offset="0.4" stopColor={CLOCK_NODE.mid} />
            <stop offset="0.78" stopColor={CLOCK_NODE.fill} />
            <stop offset="1" stopColor={CLOCK_NODE.deep} />
          </radialGradient>
          <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle
          cx={CX}
          cy={CY}
          r={OUTER_RING_R}
          className="stroke-zinc-300 dark:stroke-zinc-600"
          strokeWidth="1.35"
        />
        <circle
          cx={CX}
          cy={CY}
          r={INNER_RING_R}
          className="stroke-zinc-300 dark:stroke-zinc-600"
          strokeWidth="1.35"
        />

        {/* Fixed 01→04 path; pathLength grows/shrinks smoothly.
            Do not fade opacity on 02→01 — that hid the gradient mid-retract. */}
        <motion.path
          d={fullArc}
          stroke={`url(#${gradientId})`}
          strokeWidth={ARC_STROKE}
          strokeLinecap="butt"
          fill="none"
          filter={`url(#${glowId})`}
          initial={false}
          animate={{ pathLength: arcProgress }}
          transition={dialSpring}
        />

        {ticks.map(({ outer, inner, isMajor, isMedium, i }) => (
          <line
            key={i}
            x1={inner.x}
            y1={inner.y}
            x2={outer.x}
            y2={outer.y}
            className="stroke-[#2A2A2A] dark:stroke-zinc-400"
            strokeWidth={isMajor ? 1.7 : isMedium ? 1.2 : 0.9}
            opacity={isMajor ? 0.95 : isMedium ? 0.65 : 0.4}
            strokeLinecap="round"
          />
        ))}

        <circle
          cx={CX}
          cy={CY}
          r={R}
          className="stroke-zinc-400/70 dark:stroke-zinc-500"
          strokeWidth="1.25"
          strokeDasharray="1.5 5.5"
        />

        {/* Arrow sweeps by interpolating aim angle → geometry */}
        <g>
          <line
            x1={arrow.arrowStart.x}
            y1={arrow.arrowStart.y}
            x2={arrow.arrowEnd.x}
            y2={arrow.arrowEnd.y}
            stroke={CLOCK_NODE.fill}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d={`M ${arrow.tip.x} ${arrow.tip.y} L ${arrow.left.x} ${arrow.left.y} L ${arrow.right.x} ${arrow.right.y} Z`}
            fill={CLOCK_NODE.fill}
          />
        </g>

        {HOW_IT_WORKS_STEPS.map((step, index) => {
          const pos = polar(NODE_ANGLES[index]!, R);
          const isActive = index === safeIndex;
          return (
            <g key={step.id}>
              <motion.circle
                cx={pos.x}
                cy={pos.y}
                initial={false}
                animate={{
                  r: isActive ? 17 : 15,
                  fill: isActive ? CLOCK_NODE.fill : INACTIVE_NODE_FILL,
                }}
                transition={dialSpring}
              />
              <motion.text
                x={pos.x}
                y={pos.y + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                className="font-sans"
                initial={false}
                animate={{ fill: isActive ? "#0C1013" : INACTIVE_NODE_NUMBER }}
                transition={{
                  duration: isCompact ? 0.7 : 0.55,
                  ease: DIAL_EASE,
                }}
                fontSize="11"
                fontWeight="650"
              >
                {step.number}
              </motion.text>
            </g>
          );
        })}
      </svg>

      <div className="pointer-events-none absolute inset-[18%] flex flex-col items-center justify-center overflow-hidden px-2 text-center sm:inset-[20%]">
        <div className="relative flex h-[1.05em] w-full items-center justify-center font-sans text-[clamp(3.5rem,12vw,7.5rem)] font-bold leading-none tracking-[-0.05em]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={activeStep.number}
              className="absolute text-[#0C1013] dark:text-white"
              initial={
                isCompact
                  ? { opacity: 0, y: 8 }
                  : { opacity: 0, y: 12, filter: "blur(6px)" }
              }
              animate={
                isCompact
                  ? { opacity: 1, y: 0 }
                  : { opacity: 1, y: 0, filter: "blur(0px)" }
              }
              exit={
                isCompact
                  ? { opacity: 0, y: -6 }
                  : { opacity: 0, y: -10, filter: "blur(6px)" }
              }
              transition={{
                duration: isCompact ? 0.55 : 0.7,
                delay: isCompact ? 0 : 0.04,
                ease: DIAL_EASE,
              }}
            >
              {activeStep.number}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="relative mt-1 flex h-[1.4em] w-full max-w-full items-center justify-center sm:mt-1.5">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={activeStep.title}
              className="absolute max-w-full px-1 font-serif text-[clamp(1rem,2.8vw,1.5rem)] font-normal not-italic leading-none tracking-[-0.01em]"
              style={{ color: CLOCK_TITLE_GREEN }}
              initial={
                isCompact
                  ? { opacity: 0, y: 6 }
                  : { opacity: 0, y: 10, filter: "blur(5px)" }
              }
              animate={
                isCompact
                  ? { opacity: 1, y: 0 }
                  : { opacity: 1, y: 0, filter: "blur(0px)" }
              }
              exit={
                isCompact
                  ? { opacity: 0, y: -5 }
                  : { opacity: 0, y: -8, filter: "blur(5px)" }
              }
              transition={{
                duration: isCompact ? 0.55 : 0.7,
                delay: isCompact ? 0.03 : 0.08,
                ease: DIAL_EASE,
              }}
            >
              {activeStep.title}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
