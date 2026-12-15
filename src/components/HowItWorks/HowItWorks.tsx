"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { HOW_IT_WORKS_STEPS } from "@/components/HowItWorks/how-it-works-data";
import { SectionHeader } from "@/components/HowItWorks/SectionHeader";
import { StepCard } from "@/components/HowItWorks/StepCard";
import { StepConnector } from "@/components/HowItWorks/StepConnector";
import { useLenisContainer } from "@/components/SmoothScroll/useLenisContainer";
import { sectionPaddingX } from "@/lib/design";

const STEP_COUNT = HOW_IT_WORKS_STEPS.length;
/** Zoom-in + 4 steps + zoom-out */
const TOTAL_SEGMENTS = STEP_COUNT + 2;
/** Scroll distance per segment */
const TRACK_VH_PER_STEP = 100;
/** Scale at the zoomed-out ends */
const ZOOM_OUT_SCALE = 0.72;
const STEP_EASE = [0.22, 1, 0.36, 1] as const;
const STAGE_SPRING = { stiffness: 90, damping: 26, mass: 0.75 };
const STAGE_SPRING_MOBILE = { stiffness: 140, damping: 30, mass: 0.65 };

function stepFromProgress(value: number): number {
  const segment = value * TOTAL_SEGMENTS;
  // Seg 0: zoom-in on step 01. Seg 1–4: steps. Seg 5: zoom-out on step 04.
  if (segment < 1) return 0;
  if (segment >= 1 + STEP_COUNT) return STEP_COUNT - 1;
  return Math.min(STEP_COUNT - 1, Math.floor(segment + 1e-4) - 1);
}

/**
 * Homepage How it works — sticky dial follows normal site scroll (no hijack / lock).
 */
export function HowItWorks() {
  const trackRef = useRef<HTMLDivElement>(null);
  const container = useLenisContainer();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 1279px)").matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1279px)");
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    container,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (STEP_COUNT === 0) return;
    const next = stepFromProgress(value);
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const introEnd = 1 / TOTAL_SEGMENTS;
  const outroStart = (1 + STEP_COUNT) / TOTAL_SEGMENTS;

  const stageScaleRaw = useTransform(
    scrollYProgress,
    [0, introEnd, outroStart, 1],
    [ZOOM_OUT_SCALE, 1, 1, ZOOM_OUT_SCALE],
  );
  const stageOpacityRaw = useTransform(
    scrollYProgress,
    [0, introEnd, outroStart, 1],
    [0.88, 1, 1, 0.88],
  );
  const stageSpring = isCompact ? STAGE_SPRING_MOBILE : STAGE_SPRING;
  const stageScale = useSpring(stageScaleRaw, stageSpring);
  const stageOpacity = useSpring(stageOpacityRaw, stageSpring);

  const discovery = HOW_IT_WORKS_STEPS[0]!;
  const prototype = HOW_IT_WORKS_STEPS[1]!;
  const build = HOW_IT_WORKS_STEPS[2]!;
  const launch = HOW_IT_WORKS_STEPS[3]!;

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="w-full max-w-[100vw] bg-[#F7F6F2] pt-1 pb-0 dark:bg-[#0a0a0a] sm:pt-2 md:pt-4 lg:pt-6"
    >
      <div
        className={`mx-auto flex w-full max-w-[100rem] flex-col gap-2 sm:gap-3 md:gap-3 lg:gap-4 ${sectionPaddingX.portfolio}`}
      >
        <SectionHeader />

        <div
          ref={trackRef}
          className="relative w-full"
          style={{
            height: `${Math.max(TOTAL_SEGMENTS, 1) * TRACK_VH_PER_STEP}vh`,
          }}
        >
          <div className="sticky top-0 flex h-dvh w-full flex-col justify-center overflow-x-clip pt-2 pb-2 sm:pt-3 xl:h-auto xl:min-h-svh xl:overflow-visible xl:py-8 xl:pb-2">
            <motion.div
              className="origin-center will-change-transform"
              style={{ scale: stageScale, opacity: stageOpacity }}
            >
              {/* Below xl — dial + active step only, centered in viewport */}
              <div className="flex w-full max-w-full flex-col items-center justify-center gap-3 overflow-x-clip sm:gap-4 xl:hidden">
                <StepConnector instanceId="mobile" activeIndex={activeIndex} />
                <div className="relative mx-auto min-h-[9.5rem] w-full max-w-[20rem] px-1 sm:max-w-sm md:max-w-md">
                  <AnimatePresence mode="sync" initial={false}>
                    {HOW_IT_WORKS_STEPS.map((step, index) =>
                      index === activeIndex ? (
                        <motion.div
                          key={step.id}
                          className="absolute inset-x-0 top-0 w-full px-1"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{
                            duration: isCompact ? 0.28 : 0.48,
                            ease: STEP_EASE,
                          }}
                        >
                          <StepCard
                            step={step}
                            active
                            disableScale
                            className="mx-auto"
                          />
                        </motion.div>
                      ) : null,
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* xl+: corner steps around central dial */}
              <div className="relative hidden min-h-[36rem] w-full xl:block xl:min-h-[40rem]">
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="w-full max-w-[34rem] xl:max-w-[36rem]">
                    <StepConnector
                      instanceId="desktop"
                      activeIndex={activeIndex}
                    />
                  </div>
                </div>

                <div className="relative z-10 grid grid-cols-[minmax(0,1fr)_minmax(22rem,36rem)_minmax(0,1fr)] grid-rows-2 gap-x-6 gap-y-28 xl:gap-x-10 xl:gap-y-32">
                  <StepCard
                    step={discovery}
                    active={activeIndex === 0}
                    align="left"
                  />
                  <div aria-hidden className="min-h-[16rem]" />
                  <StepCard
                    step={prototype}
                    active={activeIndex === 1}
                    align="left"
                  />

                  <StepCard
                    step={launch}
                    active={activeIndex === 3}
                    align="left"
                  />
                  <div aria-hidden className="min-h-[16rem]" />
                  <StepCard
                    step={build}
                    active={activeIndex === 2}
                    align="left"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
