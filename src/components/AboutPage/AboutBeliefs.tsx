"use client";

import {
  Code2,
  GitBranch,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ABOUT_PAGE } from "@/components/AboutPage/content";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

const BELIEF_ICONS: readonly LucideIcon[] = [
  Users,
  ShieldCheck,
  GitBranch,
  Code2,
];

/**
 * Flush connected strip — same layout language as DedicatedBenefits:
 * dark panel columns, default first green, hover swaps active cell.
 */
export function AboutBeliefs() {
  const { beliefs } = ABOUT_PAGE;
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
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeIndex = hoveredIndex ?? 0;

  return (
    <section
      ref={sectionRef}
      id="beliefs"
      aria-labelledby="about-beliefs-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-8 sm:gap-10 md:gap-12 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={beliefs.badge}
            title={
              <>
                <span className="block text-[#0C1013] dark:text-white">
                  What
                </span>
                <span className="block text-[#B0AEA8] dark:text-zinc-500">
                  we believe
                </span>
              </>
            }
            description={beliefs.description}
            titleId="about-beliefs-heading"
          />
        </ScrollReveal>

        <ul
          onMouseLeave={() => setHoveredIndex(null)}
          className={`flex snap-x snap-mandatory gap-0 overflow-x-auto border border-[#05FF85]/50 bg-white dark:border-white/20 dark:bg-[#141414] ${
            inView ? "opacity-100" : "opacity-0"
          } transition-opacity duration-700`}
        >
          {beliefs.items.map((item, index) => {
            const delayMs = 80 + index * 70;
            const Icon = BELIEF_ICONS[index];
            const isActive = index === activeIndex;

            return (
              <li
                key={item.id}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`min-w-[78%] snap-center border-[#05FF85]/50 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 sm:min-w-[48%] lg:min-w-0 lg:flex-1 dark:border-white/15 ${
                  index > 0 ? "border-l" : ""
                } ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <article
                  onMouseEnter={() => setHoveredIndex(index)}
                  className={`flex h-full min-h-[17rem] flex-col p-6 transition-colors duration-300 sm:min-h-[18.5rem] sm:p-7 md:p-8 ${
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
                    {Icon ? (
                      <Icon className="size-7" strokeWidth={1.5} />
                    ) : null}
                  </span>

                  <h3
                    className={`mt-6 font-sans text-xl font-bold leading-snug tracking-[-0.01em] transition-colors duration-300 sm:text-2xl ${
                      isActive
                        ? "text-[#0C1013]"
                        : "text-[#0C1013] dark:text-white"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-3 font-sans text-base leading-[1.6] tracking-[-0.01em] transition-colors duration-300 sm:text-lg ${
                      isActive
                        ? "text-[#0C1013]/75"
                        : "text-[#3d4450] dark:text-zinc-400"
                    }`}
                  >
                    {item.description}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
