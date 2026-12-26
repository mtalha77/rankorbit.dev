"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { customSoftwareColors } from "@/lib/design/colors";

const PREFIX = "We Turn Bold Ideas Into Powerful ";
const ACCENT = "Digital Products";
const HEADLINE = `${PREFIX}${ACCENT}`;

const TYPE_MS = 95;
const DELETE_MS = 55;
const HOLD_FULL_MS = 1400;
const HOLD_EMPTY_MS = 420;
const START_DELAY_MS = 320;

/**
 * Figma Rank-Dev home hero headline + support copy.
 * Prefix is static; “Digital Products” holds, backfolds, then types forward — loop.
 *
 * The full headline is in the first paint (server HTML included). It used to
 * start empty and type in after the scripts loaded, which made the largest
 * text on the page appear seconds late on phones.
 */
export function HeroHeading() {
  const reduceMotion = useReducedMotion();
  const [typedAccent, setTypedAccent] = useState(ACCENT);

  useEffect(() => {
    // Reduced motion: the full word is already shown, so nothing to animate.
    if (reduceMotion) return;

    // Start from the full word: hold it, then delete and retype in a loop.
    let index = ACCENT.length;
    let deleting = true;
    let raf = 0;
    let elapsed = 0;
    let last = 0;
    let started = false;
    let pauseUntil = 0;

    const tick = (now: number) => {
      if (!started) {
        started = true;
        last = now;
        pauseUntil = now + HOLD_FULL_MS;
      }

      const delta = now - last;
      last = now;

      if (now < pauseUntil) {
        raf = requestAnimationFrame(tick);
        return;
      }

      elapsed += delta;
      const step = deleting ? DELETE_MS : TYPE_MS;

      while (elapsed >= step) {
        elapsed -= step;

        if (!deleting) {
          index = Math.min(index + 1, ACCENT.length);
          setTypedAccent(ACCENT.slice(0, index));
          if (index >= ACCENT.length) {
            deleting = true;
            pauseUntil = now + HOLD_FULL_MS;
            elapsed = 0;
            break;
          }
        } else {
          index = Math.max(index - 1, 0);
          setTypedAccent(ACCENT.slice(0, index));
          if (index <= 0) {
            deleting = false;
            pauseUntil = now + HOLD_EMPTY_MS;
            elapsed = 0;
            break;
          }
        }
      }

      raf = requestAnimationFrame(tick);
    };

    const timeoutId = window.setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, START_DELAY_MS);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(raf);
    };
  }, [reduceMotion]);

  return (
    <div className="mx-auto w-full min-w-0 max-w-[1100px] px-1 text-center">
      <h1
        aria-label={HEADLINE}
        className="font-sans text-[clamp(1.85rem,8.5vw,2.5rem)] font-bold leading-[1.08] tracking-[0.02em] text-white sm:text-[52px] sm:leading-[1.06] md:text-[64px] lg:text-[76px] xl:text-[84px]"
      >
        <span aria-hidden>
          {PREFIX}
          <span style={{ color: customSoftwareColors.accent }}>{typedAccent}</span>
          <span
            className="ml-[0.08em] inline-block h-[0.85em] w-[0.08em] translate-y-[0.08em] animate-pulse align-baseline opacity-90"
            style={{ backgroundColor: customSoftwareColors.accent }}
          />
        </span>
      </h1>
      <p className="mx-auto mt-5 max-w-[38rem] text-[16px] leading-[1.55] font-normal tracking-[-0.01em] text-white/70 sm:mt-6 sm:max-w-[44rem] sm:text-[18px] md:mt-7 md:max-w-[48rem] md:text-[20px] md:leading-[1.6]">
        We build custom software and AI solutions that help businesses stand
        out, connect with the right audience, and accelerate growth.
      </p>
    </div>
  );
}
