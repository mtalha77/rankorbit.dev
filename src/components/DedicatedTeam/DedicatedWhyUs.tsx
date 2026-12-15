"use client";

import {
  ArrowLeftRight,
  Globe,
  Star,
  Target,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { HOVER_GRADIENT } from "@/components/DedicatedTeam/card-styles";
import { DEDICATED_WHY_US } from "@/components/DedicatedTeam/content";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

const WHY_ICONS: readonly LucideIcon[] = [Star, Target, Globe, ArrowLeftRight];

/** Staggered offsets + slight tilts for a looser, more alive stack. */
const CARD_LAYOUT = [
  { offset: "0%", rotate: "-1.4deg", width: "92%" },
  { offset: "8%", rotate: "1.1deg", width: "90%" },
  { offset: "2%", rotate: "-0.8deg", width: "94%" },
  { offset: "12%", rotate: "1.5deg", width: "88%" },
] as const;

export function DedicatedWhyUs() {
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
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      aria-labelledby="dedicated-why-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={DEDICATED_WHY_US.badge}
            title={DEDICATED_WHY_US.title}
            align="center"
            titleId="dedicated-why-heading"
            stackedTitle
          />
        </ScrollReveal>

        <ul className="relative mx-auto flex w-full max-w-[72rem] flex-col gap-5 sm:gap-6 md:gap-7">
          {DEDICATED_WHY_US.items.map((item, index) => {
            const delayMs = 90 + index * 130;
            const layout = CARD_LAYOUT[index] ?? CARD_LAYOUT[0]!;
            const Icon = WHY_ICONS[index];

            return (
              <li
                key={item.title}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                  marginLeft: layout.offset,
                  width: layout.width,
                  transform: inView
                    ? `translateY(0) rotate(${layout.rotate})`
                    : `translateY(2.5rem) rotate(${layout.rotate})`,
                }}
                className={`group relative origin-center transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 hover:z-10 hover:!rotate-0 ${
                  inView ? "opacity-100" : "opacity-0"
                }`}
              >
                <article className="relative overflow-hidden rounded-[1.75rem] border border-zinc-200/80 bg-white shadow-[0_16px_40px_-26px_rgba(12,16,19,0.32)] transition-[border-color,box-shadow,transform] duration-500 hover:border-transparent hover:shadow-[0_28px_56px_-22px_rgba(4,155,86,0.3)] dark:border-white/10 dark:bg-[#141414]">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 origin-left scale-x-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    style={{ backgroundImage: HOVER_GRADIENT }}
                  />

                  <div className="relative z-10 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
                    <span
                      style={{
                        transitionDelay: inView ? `${delayMs + 80}ms` : "0ms",
                      }}
                      className={`inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[#049B56]/30 bg-[#F7F6F2] text-[#049B56] transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-500 group-hover:scale-110 group-hover:border-white/35 group-hover:bg-white/15 group-hover:text-white dark:border-[#05FF85]/30 dark:bg-[#0C1013] dark:text-[#05FF85] ${
                        inView
                          ? "scale-100 opacity-100"
                          : "scale-75 opacity-0"
                      }`}
                    >
                      {Icon ? (
                        <Icon
                          aria-hidden
                          className="size-5"
                          strokeWidth={1.75}
                        />
                      ) : null}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="max-w-xl font-sans text-xl font-bold leading-snug tracking-[0.02em] text-[#22211F] transition-colors duration-500 group-hover:text-white sm:text-2xl dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-3xl font-sans text-base leading-[1.6] tracking-[-0.01em] text-[#757472] transition-colors duration-500 group-hover:text-white/80 sm:text-lg dark:text-zinc-400">
                        {item.description}
                      </p>
                    </div>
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
