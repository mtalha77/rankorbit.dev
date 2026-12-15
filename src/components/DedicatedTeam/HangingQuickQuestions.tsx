"use client";

/**
 * Hanging pinned Q&A cards — curved shelf with irregular spacing.
 * Brand-tinted pastels; no decorative props or notebook lines.
 */

import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

export type QuickQuestionItem = {
  question: string;
  answer: string;
};

type HangingQuickQuestionsProps = {
  title?: string;
  subtitle?: string;
  titleId: string;
  items: readonly QuickQuestionItem[];
  /** Case Studies-style two-tone stacked title (Dedicated page). */
  stackedTitle?: boolean;
};

/** Brand-family pastels (mint / lime / sage / butter) — no purple. */
const CARD_TONES = [
  {
    panel: "bg-[#CFF5E0]",
    pin: "#049B56",
    pinShade: "#036B3C",
    number: "text-[#049B56]",
  },
  {
    panel: "bg-[#D9F7C4]",
    pin: "#3F9B45",
    pinShade: "#2D7032",
    number: "text-[#2D7032]",
  },
  {
    panel: "bg-[#D4EFE8]",
    pin: "#0E7A4F",
    pinShade: "#0A5A3A",
    number: "text-[#0E7A4F]",
  },
  {
    panel: "bg-[#F0F2C4]",
    pin: "#8A9B2E",
    pinShade: "#5F6B1F",
    number: "text-[#5F6B1F]",
  },
] as const;

/** Curve offsets + irregular gaps + slight tilts (desktop). */
const CARD_LAYOUT = [
  {
    rotate: "-rotate-[4deg]",
    offset: "lg:-translate-y-1 lg:mt-0",
    gap: "lg:mr-[-0.75rem]",
    pinX: "left-[46%]",
  },
  {
    rotate: "rotate-[3.5deg]",
    offset: "lg:translate-y-10 lg:mt-2",
    gap: "lg:mr-[1.25rem]",
    pinX: "left-[52%]",
  },
  {
    rotate: "-rotate-[2.5deg]",
    offset: "lg:translate-y-1 lg:mt-0",
    gap: "lg:mr-[-1rem]",
    pinX: "left-[44%]",
  },
  {
    rotate: "rotate-[4deg]",
    offset: "lg:translate-y-12 lg:mt-3",
    gap: "lg:mr-0",
    pinX: "left-[50%]",
  },
] as const;

function PushPin({ color, shade }: { color: string; shade: string }) {
  return (
    <svg
      viewBox="0 0 32 48"
      className="size-9 drop-shadow-[0_3px_4px_rgba(12,16,19,0.28)] sm:size-10"
      aria-hidden
    >
      <ellipse cx="16" cy="14" rx="11" ry="10" fill={color} />
      <ellipse cx="16" cy="12" rx="8" ry="7" fill={shade} opacity="0.35" />
      <circle cx="13" cy="10" r="2.2" fill="white" opacity="0.45" />
      <path
        d="M16 22 L16 44"
        stroke={shade}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M16 22 L16 44"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function HangingQuickQuestions({
  title = "4 Questions That Might Be Useful for You",
  subtitle = "Quick way to understand your immediate needs",
  titleId,
  items,
  stackedTitle = false,
}: HangingQuickQuestionsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const cards = items.slice(0, 4);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby={titleId}
      className="relative w-full max-w-[100vw] overflow-hidden bg-white pb-10 pt-14 dark:bg-[#0d0d0d] sm:pb-12 sm:pt-16 md:pb-14 md:pt-20"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            title={title}
            description={subtitle}
            align="center"
            titleId={titleId}
            stackedTitle={stackedTitle}
          />
        </ScrollReveal>

        {/* Curved hanging shelf — irregular gaps, staggered heights */}
        <ul className="mt-10 flex flex-col items-center gap-10 sm:mt-12 lg:flex-row lg:items-start lg:justify-center lg:gap-0 lg:pb-8">
          {cards.map((item, index) => {
            const tone = CARD_TONES[index]!;
            const layout = CARD_LAYOUT[index]!;
            const delayMs = 100 + index * 110;
            const number = String(index + 1).padStart(2, "0");

            return (
              <li
                key={item.question}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`relative w-full max-w-[17.5rem] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 sm:max-w-[18.5rem] lg:w-[min(18.5rem,22%)] lg:max-w-none ${layout.gap} ${layout.offset} ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >
                <article
                  className={`relative rounded-[1.75rem] border border-black/[0.04] bg-white p-3 shadow-[0_2px_8px_rgba(12,16,19,0.06),0_12px_28px_rgba(12,16,19,0.1),0_28px_56px_-12px_rgba(12,16,19,0.14)] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(12,16,19,0.08),0_18px_36px_rgba(12,16,19,0.12),0_36px_64px_-12px_rgba(12,16,19,0.18)] dark:border-white/10 dark:shadow-[0_2px_8px_rgba(0,0,0,0.35),0_16px_40px_rgba(0,0,0,0.45)] ${layout.rotate}`}
                >
                  {/* Push pin */}
                  <div
                    className={`pointer-events-none absolute -top-4 z-20 -translate-x-1/2 ${layout.pinX}`}
                  >
                    <PushPin color={tone.pin} shade={tone.pinShade} />
                  </div>

                  <p
                    className={`px-2 pt-5 font-sans text-sm font-bold tracking-[0.04em] ${tone.number}`}
                  >
                    {number}
                  </p>

                  <div
                    className={`mt-2 flex min-h-[14.5rem] flex-col rounded-[1.35rem] px-4 py-5 sm:min-h-[15.5rem] sm:px-5 sm:py-6 ${tone.panel}`}
                  >
                    <h3 className="font-sans text-lg font-bold leading-snug tracking-[0.01em] text-[#0C1013] sm:text-xl">
                      {item.question}
                    </h3>
                    <p className="mt-3 font-sans text-sm leading-[1.65] tracking-[-0.01em] text-[#3A3A38] sm:text-[0.9375rem]">
                      {item.answer}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
