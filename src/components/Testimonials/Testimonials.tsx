"use client";

import { motion } from "framer-motion";
import { useCallback, useState } from "react";
import { TestimonialCard } from "@/components/Testimonials/TestimonialCard";
import { TestimonialHeader } from "@/components/Testimonials/TestimonialHeader";
import { TESTIMONIAL_STACK } from "@/components/Testimonials/testimonial-content";
import { sectionPaddingX } from "@/lib/design";

const DECK_COUNT = TESTIMONIAL_STACK.length;

const STACK_EASE = [0.22, 1, 0.36, 1] as const;

const FRONT_TRANSITION = {
  type: "tween" as const,
  duration: 0.8,
  ease: STACK_EASE,
};

const BACK_TRANSITION = {
  type: "tween" as const,
  duration: 0.75,
  ease: STACK_EASE,
};

type Slot = "front" | "backLeft" | "backRight" | "hidden";

const SLOT_POSE: Record<
  Slot,
  {
    x: string;
    y: number;
    rotate: number;
    scale: number;
    opacity: number;
    zIndex: number;
  }
> = {
  front: {
    x: "0%",
    y: -6,
    rotate: 0,
    scale: 1.02,
    opacity: 1,
    zIndex: 50,
  },
  backRight: {
    x: "10%",
    y: 16,
    rotate: 8,
    scale: 0.88,
    opacity: 0.88,
    zIndex: 20,
  },
  backLeft: {
    x: "-10%",
    y: 16,
    rotate: -8,
    scale: 0.88,
    opacity: 0.88,
    zIndex: 20,
  },
  hidden: {
    x: "0%",
    y: 36,
    rotate: 0,
    scale: 0.82,
    opacity: 0,
    zIndex: 1,
  },
};

type TestimonialsProps = {
  /** Hide the “Testimonial” pill badge only. */
  hideBadge?: boolean;
  /** Dedicated / MVP / service pages — stacked section heading. */
  pageAligned?: boolean;
};

type StackArrowProps = {
  direction: "prev" | "next";
  disabled?: boolean;
  onClick: () => void;
};

function StackArrow({ direction, disabled = false, onClick }: StackArrowProps) {
  const label = direction === "prev" ? "Previous testimonial" : "Next testimonial";

  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E6E4DF] bg-white shadow-[0_8px_24px_-12px_rgba(12,16,19,0.25)] transition-[transform,opacity,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#0C1013]/25 hover:bg-[#F7F6F2] active:scale-[0.96] disabled:pointer-events-none disabled:opacity-35 dark:border-white/15 dark:bg-[#1a1a1a] dark:hover:border-white/35 dark:hover:bg-[#222] sm:size-12 md:size-14"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5 text-[#0C1013] dark:text-white sm:size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {direction === "prev" ? (
          <path d="M15 6l-6 6 6 6" />
        ) : (
          <path d="M9 6l6 6-6 6" />
        )}
      </svg>
    </button>
  );
}

/** Linear deck — no wrap, so end cards do not jump across the fan. */
function slotForIndex(index: number, activeIndex: number): Slot {
  if (index === activeIndex) return "front";
  if (index === activeIndex - 1) return "backLeft";
  if (index === activeIndex + 1) return "backRight";
  return "hidden";
}

/**
 * Homepage Testimonials — fan stack with prev/next only.
 * No scroll-pin: users can scroll past freely.
 */
export function Testimonials({
  hideBadge = false,
  pageAligned = false,
}: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const goToIndex = useCallback((index: number) => {
    if (DECK_COUNT === 0) return;
    const next = Math.min(DECK_COUNT - 1, Math.max(0, index));
    setActiveIndex((prev) => (prev === next ? prev : next));
  }, []);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full max-w-[100vw] overflow-x-clip bg-[#F7F6F2] pt-8 pb-8 dark:bg-[#0a0a0a] sm:pt-10 sm:pb-10 md:pt-12 md:pb-12 lg:pt-14 lg:pb-14"
    >
      <div
        className={`mx-auto flex w-full max-w-[100rem] flex-col gap-10 sm:gap-12 md:gap-14 lg:gap-16 ${sectionPaddingX.portfolio}`}
      >
        <TestimonialHeader hideBadge={hideBadge} pageAligned={pageAligned} />

        <div className="relative flex w-full items-center justify-center overflow-x-clip py-4 sm:py-5">
          <div className="relative mx-auto flex w-full max-w-[56rem] flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5 md:gap-8 lg:max-w-[64rem]">
            <div className="order-2 flex items-center justify-center gap-3 sm:order-1 sm:contents">
              <StackArrow
                direction="prev"
                disabled={activeIndex <= 0}
                onClick={() => goToIndex(activeIndex - 1)}
              />
              <div className="sm:hidden">
                <StackArrow
                  direction="next"
                  disabled={activeIndex >= DECK_COUNT - 1}
                  onClick={() => goToIndex(activeIndex + 1)}
                />
              </div>
            </div>

            <div className="relative order-1 mx-auto w-full min-w-0 max-w-[28rem] overflow-visible py-2 sm:order-2 sm:max-w-[32rem] sm:py-3 md:max-w-[36rem]">
              <div className="invisible" aria-hidden>
                <TestimonialCard item={TESTIMONIAL_STACK[0]!} />
              </div>

              {TESTIMONIAL_STACK.map((item, index) => {
                const slot = slotForIndex(index, activeIndex);
                const pose = SLOT_POSE[slot];
                const isFront = slot === "front";

                return (
                  <motion.div
                    key={item.id}
                    className="absolute inset-x-0 top-2 will-change-transform sm:top-3"
                    initial={false}
                    animate={pose}
                    transition={{
                      ...(isFront ? FRONT_TRANSITION : BACK_TRANSITION),
                      zIndex: { duration: 0 },
                    }}
                    style={{
                      pointerEvents: isFront ? "auto" : "none",
                      transformOrigin: "50% 80%",
                    }}
                    aria-hidden={!isFront}
                  >
                    <TestimonialCard
                      item={item}
                      className={
                        isFront
                          ? "shadow-[0_28px_70px_-18px_rgba(12,16,19,0.45)] dark:shadow-[0_28px_70px_-18px_rgba(0,0,0,0.75)]"
                          : ""
                      }
                    />
                  </motion.div>
                );
              })}
            </div>

            <div className="order-3 hidden sm:block">
              <StackArrow
                direction="next"
                disabled={activeIndex >= DECK_COUNT - 1}
                onClick={() => goToIndex(activeIndex + 1)}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
