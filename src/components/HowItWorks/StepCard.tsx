"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import type { HowItWorksStep } from "@/components/HowItWorks/how-it-works-data";

/** Bright in night mode; a bit deeper in day mode. */
const ACTIVE_STEP_GREEN_DARK = "#05FF85";
const ACTIVE_STEP_GREEN_LIGHT = "#04B865";
const INACTIVE_STEP_NUMBER = "#ACB8B8";
const INACTIVE_STEP_LINE = "#D4D4D4";

const TEXT_EASE = [0.22, 1, 0.36, 1] as const;
const ENTER_DURATION = 0.95;
const EXIT_DURATION = 0.5;
const ENTER_DELAY = 0.1;

type StepCardProps = {
  step: HowItWorksStep;
  /** Active when the dial pointer is on this step — text grows + turns green. */
  active?: boolean;
  /** Desktop text alignment. */
  align?: "left" | "right";
  /**
   * Skip active scale-up (mobile stacked layout). Scale from a side origin
   * overflows the viewport on narrow screens.
   */
  disableScale?: boolean;
  className?: string;
};

/** Left accent line + number beside title + description; grows when active. */
export function StepCard({
  step,
  active = false,
  align = "left",
  disableScale = false,
  className = "",
}: StepCardProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const activeGreen = isDark ? ACTIVE_STEP_GREEN_DARK : ACTIVE_STEP_GREEN_LIGHT;
  const accent = active ? activeGreen : INACTIVE_STEP_NUMBER;
  const lineColor = active ? activeGreen : INACTIVE_STEP_LINE;
  const titleColor = active
    ? activeGreen
    : isDark
      ? "#FFFFFF"
      : "#0C1013";
  const bodyColor = active
    ? activeGreen
    : isDark
      ? "#A1A1AA"
      : "#757472";
  const origin =
    align === "right" ? "right center" : "left center";

  return (
    <article
      className={`flex w-full max-w-[18rem] gap-3 sm:max-w-[20rem] md:max-w-[21.5rem] xl:max-w-[23rem] ${
        align === "right"
          ? "md:ml-auto md:flex-row-reverse md:text-right"
          : "md:text-left"
      } ${className}`}
    >
      <motion.span
        className="mt-1 w-px shrink-0 origin-top"
        initial={false}
        animate={{
          height: active ? "4rem" : "3.25rem",
          backgroundColor: lineColor,
        }}
        transition={{
          duration: active ? ENTER_DURATION : EXIT_DURATION,
          delay: active ? ENTER_DELAY : 0,
          ease: TEXT_EASE,
        }}
        aria-hidden
      />

      <motion.div
        className={`flex min-w-0 flex-col gap-2.5 sm:gap-3 ${
          align === "right" ? "md:items-end" : "items-start"
        }`}
        initial={false}
        animate={{
          scale: disableScale ? 1 : active ? 1.12 : 1,
          opacity: active ? 1 : 0.55,
        }}
        transition={{
          duration: active ? ENTER_DURATION : EXIT_DURATION,
          delay: active ? ENTER_DELAY : 0,
          ease: TEXT_EASE,
        }}
        style={{ transformOrigin: origin }}
      >
        <div
          className={`flex items-start gap-2 ${
            align === "right" ? "md:flex-row-reverse" : ""
          }`}
        >
          <motion.p
            className="shrink-0 pt-1.5 font-sans text-[0.7rem] font-semibold leading-none tracking-[-0.01em] sm:pt-2 sm:text-xs"
            initial={false}
            animate={{ color: accent }}
            transition={{
              duration: active ? ENTER_DURATION : EXIT_DURATION,
              delay: active ? ENTER_DELAY : 0,
            }}
          >
            {step.number}
          </motion.p>
          <motion.h3
            className="font-sans text-[1.375rem] font-bold leading-[1.2] tracking-[-0.03em] sm:text-[1.5rem] md:text-[1.625rem]"
            initial={false}
            animate={{ color: titleColor }}
            transition={{
              duration: active ? ENTER_DURATION : EXIT_DURATION,
              delay: active ? ENTER_DELAY : 0,
            }}
          >
            {step.title}
          </motion.h3>
        </div>

        <motion.p
          className="font-sans text-lg font-normal leading-[1.65] tracking-[-0.01em] sm:text-xl md:text-[1.375rem] md:leading-[1.6]"
          initial={false}
          animate={{ color: bodyColor }}
          transition={{
            duration: active ? ENTER_DURATION : EXIT_DURATION,
            delay: active ? ENTER_DELAY + 0.06 : 0,
          }}
        >
          {step.description}
        </motion.p>
      </motion.div>
    </article>
  );
}
