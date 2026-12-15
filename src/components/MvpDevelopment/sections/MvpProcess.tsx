"use client";

import {
  ClipboardList,
  Code2,
  Package,
  Palette,
  RefreshCw,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { splitStackedTitle } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { MVP_PROCESS } from "@/components/MvpDevelopment/content";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

const STEPS = MVP_PROCESS.steps;

const STEP_ICONS: readonly LucideIcon[] = [
  ClipboardList,
  Palette,
  Code2,
  Rocket,
  RefreshCw,
];

/** Connected process strip — default first green; clears when another is hovered. */
export function MvpProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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

  const activeIndex = hoveredIndex ?? 0;
  const stackedHeading = splitStackedTitle(MVP_PROCESS.title);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="mvp-process-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-8 sm:gap-10 md:gap-12 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <h2
            id="mvp-process-heading"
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
              <span className="text-[#0C1013] dark:text-white">
                {MVP_PROCESS.title}
              </span>
            )}
          </h2>
        </ScrollReveal>

        <ol
          onMouseLeave={() => setHoveredIndex(null)}
          className={`flex snap-x snap-mandatory gap-0 overflow-x-auto border border-[#05FF85]/50 bg-white dark:border-white/20 dark:bg-[#141414] ${
            inView ? "opacity-100" : "opacity-0"
          } transition-opacity duration-700`}
        >
          {STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? Package;
            const isActive = index === activeIndex;
            const delayMs = 80 + index * 90;

            return (
              <li
                key={step.number}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`min-w-[78%] snap-center border-[#05FF85]/50 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 sm:min-w-[48%] md:min-w-0 md:flex-1 dark:border-white/15 ${
                  index > 0 ? "border-l" : ""
                } ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <article
                  onMouseEnter={() => setHoveredIndex(index)}
                  className={`flex h-full min-h-[16rem] flex-col p-5 transition-colors duration-300 sm:min-h-[18rem] sm:p-6 md:p-7 ${
                    isActive
                      ? "bg-[#05FF85]"
                      : "bg-transparent dark:bg-transparent"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`inline-flex size-10 items-center justify-center transition-colors duration-300 ${
                      isActive
                        ? "text-[#0C1013]"
                        : "text-[#8B6B4A] dark:text-[#05FF85]"
                    }`}
                  >
                    <Icon className="size-7" strokeWidth={1.5} />
                  </span>

                  <h3
                    className={`mt-6 font-sans text-lg font-bold leading-snug tracking-[-0.01em] transition-colors duration-300 sm:text-xl md:text-2xl ${
                      isActive
                        ? "text-[#0C1013]"
                        : "text-[#0C1013] dark:text-white"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-3 font-sans text-sm leading-[1.6] tracking-[-0.01em] transition-colors duration-300 sm:text-[0.9375rem] ${
                      isActive
                        ? "text-[#0C1013]/75"
                        : "text-[#3d4450] dark:text-zinc-400"
                    }`}
                  >
                    {step.description}
                  </p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
