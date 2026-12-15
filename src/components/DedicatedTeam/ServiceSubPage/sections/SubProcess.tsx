"use client";

import { useEffect, useRef, useState } from "react";
import { splitStackedTitle } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { MobileCardCarousel } from "@/components/DedicatedTeam/MobileCardCarousel";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import { sectionPaddingX } from "@/lib/design";



/**
 * Card surfaces — brand palette mapped to the video layout:
 * accent (was orange) → green, light grey → paper, black → ink.
 */
const CARD_TONES = [
  {
    surface: "bg-[#05FF85]",
    title: "text-[#0C1013]",
    body: "text-[#0C1013]/75",
    number: "text-[#0C1013]",
  },
  {
    surface: "bg-[#E8E7E3]",
    title: "text-[#0C1013]",
    body: "text-[#0C1013]/70",
    number: "text-[#0C1013]",
  },
  {
    surface: "bg-[#05FF85]",
    title: "text-[#0C1013]",
    body: "text-[#0C1013]/75",
    number: "text-[#0C1013]",
  },
  {
    surface: "bg-[#E8E7E3]",
    title: "text-[#0C1013]",
    body: "text-[#0C1013]/70",
    number: "text-[#0C1013]",
  },
] as const;

export function SubProcess() {
  const { slug, process: data } = useServiceSectionData();
  const STEPS = data.steps;
  const stackedHeading = splitStackedTitle(data.title);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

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
      id="process"
      aria-labelledby={`${slug}-process-heading`}
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-8 sm:gap-10 md:gap-12 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <h2
            id={`${slug}-process-heading`}
            className="font-sans text-[clamp(2.25rem,6vw,4rem)] font-bold uppercase leading-[0.95] tracking-[0.04em]"
          >
            {stackedHeading ? (
              <>
                <span className="block text-[#0C1013] dark:text-white">
                  {stackedHeading.top}
                </span>
                <span className="block text-[#B0AEA8] dark:text-zinc-500">
                  {stackedHeading.bottom}
                </span>
              </>
            ) : (
              <span className="text-[#0C1013] dark:text-white">{data.title}</span>
            )}
          </h2>
        </ScrollReveal>

        <MobileCardCarousel
          as="ol"
          className="gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5 lg:gap-5"
        >
          {STEPS.map((step, index) => {
            const tone = CARD_TONES[index % CARD_TONES.length]!;
            const delayMs = 80 + index * 90;

            return (
              <li
                key={step.number}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`motion-reduce:transform-none motion-reduce:opacity-100 ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                } transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]`}
              >
                <article
                  className={`group flex min-h-[22rem] flex-col rounded-[1.75rem] p-6 sm:min-h-[26rem] sm:rounded-[2rem] sm:p-7 md:min-h-[28rem] md:p-8 ${tone.surface}`}
                >
                  <h3
                    className={`font-sans text-2xl font-bold leading-none tracking-[-0.02em] sm:text-[1.75rem] md:text-[2rem] ${tone.title}`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-4 max-w-[16rem] font-sans text-sm leading-[1.55] tracking-[-0.01em] sm:text-[0.9375rem] md:text-base ${tone.body}`}
                  >
                    {step.description}
                  </p>

                  <span
                    aria-hidden
                    className={`mt-auto pt-10 font-sans text-[clamp(4.5rem,10vw,7.5rem)] font-bold leading-none tracking-[-0.06em] ${tone.number}`}
                  >
                    {step.number}
                  </span>
                </article>
              </li>
            );
          })}
        </MobileCardCarousel>
      </div>
    </section>
  );
}
