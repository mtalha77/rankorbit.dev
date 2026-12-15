"use client";

import { motion } from "framer-motion";
import type { IndustryRow } from "@/components/Industries/industries-content";
import { industryMotion } from "@/components/Industries/industry-motion";

type IndustryItemProps = {
  industry: IndustryRow;
  active: boolean;
  /** Mobile stacked card — image rendered by parent above this text */
  compact?: boolean;
  /**
   * Desktop center-image layout: show one side only.
   * Left = industry name, right = description.
   */
  side?: "left" | "right";
  /** Pinned stage — overlay labels; blur ↔ sharp on active */
  pinned?: boolean;
};

const nameClass =
  "font-sans text-[1.85rem] font-normal leading-[1.08] tracking-[-0.03em] sm:text-[2.25rem] md:text-[2.45rem] lg:text-[2.85rem] xl:text-[3.35rem] 2xl:text-[5rem]";

const descriptionClass =
  "font-sans text-xl font-normal leading-[1.5] tracking-[-0.01em] text-[#0C1013] sm:text-[1.375rem] md:text-[1.5rem] md:leading-[1.55] lg:text-[1.75rem] xl:text-[1.875rem] dark:text-white";

/**
 * Industry name (left) or description (right); blur clears when active.
 */
export function IndustryItem({
  industry,
  active,
  compact = false,
  side,
  pinned = false,
}: IndustryItemProps) {
  const tone = "text-[#0C1013] dark:text-white";

  if (pinned && side) {
    return (
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center will-change-[opacity,transform,filter]"
        initial={false}
        animate={{
          opacity: active ? 1 : industryMotion.inactiveOpacity,
          filter: active
            ? "blur(0px)"
            : `blur(${industryMotion.textBlur}px)`,
          y: active ? 0 : industryMotion.textRiseY,
          zIndex: active ? 2 : 0,
          visibility: active ? "visible" : "hidden",
        }}
        transition={{
          duration: active
            ? industryMotion.textDuration
            : industryMotion.textExitDuration,
          delay: active ? industryMotion.textEnterDelay : 0,
          ease: industryMotion.ease,
          visibility: {
            duration: 0,
            delay: active ? 0 : industryMotion.textExitDuration,
          },
        }}
        aria-hidden={!active}
      >
        {side === "left" ? (
          <p
            className={`${nameClass} relative z-20 w-full whitespace-nowrap text-center md:pr-3 md:text-right lg:pr-5 ${tone}`}
          >
            {industry.leftLabel}
          </p>
        ) : (
          <p
            className={`${descriptionClass} relative z-20 w-full max-w-[28rem] text-center md:max-w-[30rem] md:pl-3 md:text-left lg:max-w-[34rem] lg:pl-5`}
          >
            {industry.description}
          </p>
        )}
      </motion.div>
    );
  }

  const shellClass = compact
    ? "flex flex-col items-center gap-2 text-center"
    : "flex flex-col justify-center gap-1";

  return (
    <motion.div
      className={shellClass}
      initial={false}
      animate={
        compact
          ? { opacity: 1, filter: "blur(0px)", y: 0 }
          : {
              opacity: active ? 1 : 0.35,
              filter: active
                ? "blur(0px)"
                : `blur(${industryMotion.textBlur}px)`,
              y: active ? 0 : industryMotion.textRiseY,
            }
      }
      transition={{
        duration: industryMotion.textDuration,
        ease: industryMotion.ease,
      }}
    >
      <p className={`${nameClass} ${tone}`}>{industry.leftLabel}</p>
      <p className={`mt-2 max-w-[28rem] sm:mt-3 ${descriptionClass}`}>
        {industry.description}
      </p>
    </motion.div>
  );
}
