"use client";

import { Bodoni_Moda } from "next/font/google";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { AnimatedFillText } from "@/components/Innovation/AnimatedFillText";
import { INNOVATION_WORDS } from "@/components/Innovation/innovation-content";
import { useLenisContainer } from "@/components/SmoothScroll/useLenisContainer";
import { customSoftwareColors } from "@/lib/design";

const displaySerif = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/**
 * Scroll progress 0 = TECHNOLOGY enters the viewport.
 * INNOVATION starts filling then; all done as the stack reaches center.
 */
const WORD_FILL_RANGES: readonly [number, number][] = [
  [0.12, 0.4], // INNOVATION — starts a bit late after TECHNOLOGY enters
  [0.32, 0.58], // TECHNOLOGY — starts a bit late
  [0.52, 0.78], // DEVELOPMENT
  [0.72, 1.0], // GROWTH
];

/** Index of TECHNOLOGY in INNOVATION_WORDS — scroll cue for fill start. */
const TECHNOLOGY_WORD_INDEX = 1;

function useWordFill(
  scrollProgress: MotionValue<number>,
  index: number,
): MotionValue<number> {
  const [start, end] = WORD_FILL_RANGES[index] ?? [0, 1];
  return useTransform(scrollProgress, [start, end], [0, 1], { clamp: true });
}

type ScrollWordImageProps = {
  src: string;
  alt: string;
  side: "left" | "right";
  fillProgress: MotionValue<number>;
};

/** Motion peak opacity (1). Mobile dims via shell class; desktop stays full-bright. */
const IMAGE_OPACITY = 1;

const imageShellClass =
  "relative block overflow-hidden shadow-[0_10px_24px_-14px_rgba(12,16,19,0.28)] ring-1 ring-black/5 " +
  // Mobile: compact thumb above the word — day brighter, night stays quieter
  "h-[3.5rem] w-[4.75rem] rounded-[0.75rem] opacity-[0.96] dark:opacity-[0.45] " +
  // Tablet portrait thumbs
  "sm:h-[5.5rem] sm:w-[7.5rem] sm:rounded-[1rem] " +
  // Laptop / 15" — smaller floats so words stay clear of images
  "md:h-[6.75rem] md:w-[9.25rem] md:rounded-[1.1rem] md:opacity-100 md:dark:opacity-100 md:shadow-[0_16px_36px_-18px_rgba(12,16,19,0.32)] " +
  "xl:h-[8rem] xl:w-[11rem] xl:rounded-[1.2rem] " +
  // Full desktop — original large float
  "2xl:h-[11rem] 2xl:w-[15.5rem] 2xl:rounded-[1.35rem]";

const imagePositionClass = (sideIsLeft: boolean) =>
  sideIsLeft
    ? // Mobile: top-left · laptop: more clearance · 2xl: original gap
      "absolute left-0 top-0 z-0 -translate-x-[20%] -translate-y-[70%] md:left-auto md:right-[calc(100%+1.35rem)] md:top-1/2 md:z-[1] md:translate-x-0 md:-translate-y-1/2 xl:right-[calc(100%+1.55rem)] 2xl:right-[calc(100%+1.25rem)]"
    : // Mobile: top-right · laptop: more clearance · 2xl: original gap
      "absolute right-0 top-0 z-0 translate-x-[20%] -translate-y-[70%] md:left-[calc(100%+1.35rem)] md:right-auto md:top-1/2 md:z-[1] md:translate-x-0 md:-translate-y-1/2 xl:left-[calc(100%+1.55rem)] 2xl:left-[calc(100%+1.25rem)]";

const imageTiltClass = (sideIsLeft: boolean) =>
  sideIsLeft
    ? "-rotate-[10deg] md:rotate-[-6deg]"
    : "rotate-[10deg] md:rotate-[6deg]";

/** Image pops in as its word fills via scroll — one after another. */
function ScrollWordImage({ src, alt, side, fillProgress }: ScrollWordImageProps) {
  const reduceMotion = useReducedMotion();
  const sideIsLeft = side === "left";

  const opacity = useTransform(
    fillProgress,
    [0.15, 0.45, 0.85, 1],
    [0, IMAGE_OPACITY, IMAGE_OPACITY, IMAGE_OPACITY],
  );
  const scale = useTransform(fillProgress, [0.15, 0.55], [0.9, 1]);
  const x = useTransform(
    fillProgress,
    [0.15, 0.55],
    [sideIsLeft ? 10 : -10, 0],
  );
  const y = useTransform(fillProgress, [0.15, 0.55], [8, 0]);

  if (reduceMotion) {
    return (
      <span
        aria-hidden
        className={`pointer-events-none block ${imagePositionClass(sideIsLeft)}`}
        style={{ opacity: IMAGE_OPACITY }}
      >
        <span className={`${imageShellClass} ${imageTiltClass(sideIsLeft)}`}>
          <Image
            key={src}
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 76px, (max-width: 1536px) 204px, 248px"
            className="object-cover object-center"
            unoptimized
          />
        </span>
      </span>
    );
  }

  return (
    <motion.span
      aria-hidden
      className={`pointer-events-none block ${imagePositionClass(sideIsLeft)}`}
      style={{ opacity, scale, x, y }}
    >
      <span className={`${imageShellClass} ${imageTiltClass(sideIsLeft)}`}>
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 76px, (max-width: 1536px) 204px, 248px"
          className="object-cover object-center"
          unoptimized
        />
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.12) 0%, transparent 42%, rgba(12,16,19,0.18) 100%)",
          }}
        />
      </span>
    </motion.span>
  );
}

/**
 * Figma Rank-Dev stacked words — hollow outline; color fills as the
 * section enters. Images reveal one-by-one with scroll (not hover).
 */
export function InnovationWordmark() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const technologyRef = useRef<HTMLSpanElement>(null);
  const container = useLenisContainer();

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: technologyRef,
    container,
    // 0 when TECHNOLOGY enters the screen → 1 when it sits at center.
    offset: ["start end", "center center"],
  });

  const fill0 = useWordFill(scrollYProgress, 0);
  const fill1 = useWordFill(scrollYProgress, 1);
  const fill2 = useWordFill(scrollYProgress, 2);
  const fill3 = useWordFill(scrollYProgress, 3);
  const fills = [fill0, fill1, fill2, fill3];

  const isDark = mounted && resolvedTheme === "dark";
  const ink = isDark ? "#FFFFFF" : customSoftwareColors.ink;
  const accent = customSoftwareColors.accent;

  return (
    <h2
      ref={headingRef}
      id="innovation-heading"
      className={`${displaySerif.className} relative z-10 mx-auto flex w-full max-w-[58rem] flex-col items-center gap-6 overflow-visible px-1 text-center sm:gap-7 md:max-w-[66rem] md:gap-5 md:px-24 xl:max-w-[70rem] xl:px-28 2xl:max-w-[58rem] 2xl:gap-6 2xl:px-0`}
    >
      {INNOVATION_WORDS.map((word, index) => {
        const isAccent = word.tone === "accent";
        const color = isAccent ? accent : ink;
        const fill = fills[index]!;
        const isTechnology = index === TECHNOLOGY_WORD_INDEX;

        return (
          <span
            key={word.label}
            ref={isTechnology ? technologyRef : undefined}
            className="relative inline-flex w-fit max-w-full justify-center"
          >
            <ScrollWordImage
              src={word.imageSrc}
              alt={word.label}
              side={word.imageSide}
              fillProgress={fill}
            />
            <AnimatedFillText
              fillProgress={fill}
              fillColor={color}
              outlineColor={color}
              className="relative z-20 max-w-full text-[clamp(2.6rem,8.2vw,7.5rem)] font-medium uppercase leading-none tracking-[-0.035em] drop-shadow-[0_2px_18px_rgba(247,246,242,0.85)] hover:z-30 sm:text-[clamp(3.5rem,10vw,7.5rem)] md:text-[clamp(2.9rem,5.1vw,4.65rem)] xl:text-[clamp(3.15rem,5.4vw,5.15rem)] 2xl:text-[clamp(3.5rem,10vw,7.5rem)] dark:drop-shadow-[0_2px_18px_rgba(10,10,10,0.75)]"
            >
              {word.label}
            </AnimatedFillText>
          </span>
        );
      })}
    </h2>
  );
}
