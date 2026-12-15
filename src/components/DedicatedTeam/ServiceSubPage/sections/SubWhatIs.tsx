"use client";

import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

export function SubWhatIs() {
  const { slug, whatIs: data } = useServiceSectionData();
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
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby={`${slug}-about-heading`}
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] pb-16 pt-12 dark:bg-[#0a0a0a] sm:pb-20 sm:pt-14 md:pb-24 md:pt-16"
    >
      <div
        className={`relative mx-auto grid w-full max-w-[100rem] gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16 xl:gap-20 ${sectionPaddingX.portfolio}`}
      >
        <div className="flex h-full flex-col justify-start">
          <ScrollReveal>
            <DedicatedSectionHeading
              badge={data.badge}
              title={data.title}
              align="left"
              titleId={`${slug}-about-heading`}
              stackedTitle
            />
          </ScrollReveal>

          <div className="mt-7 space-y-4 sm:mt-8">
            {data.paragraphs.map((paragraph, index) => (
              <ScrollReveal key={paragraph.slice(0, 32)} delay={80 + index * 90}>
                <p className="font-sans text-base leading-[1.7] tracking-[-0.01em] text-[#757472] sm:text-lg dark:text-zinc-400">
                  {paragraph}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ul
          className={`relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-zinc-200/80 bg-white transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-white/10 dark:bg-[#141414] ${
            inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {data.points.map((point, index) => {
            const delayMs = 160 + index * 90;

            return (
              <li
                key={point}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`group flex flex-1 items-start gap-4 px-6 py-6 transition-[opacity,transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 sm:gap-5 sm:px-8 sm:py-7 ${
                  index < data.points.length - 1
                    ? "border-b border-zinc-200/70 dark:border-white/[0.08]"
                    : ""
                } ${
                  inView
                    ? "translate-x-0 opacity-100"
                    : "translate-x-4 opacity-0"
                }`}
              >
                <span
                  aria-hidden
                  className="mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#05FF85]/12 text-[#049B56] transition-colors duration-300 group-hover:bg-[#05FF85] group-hover:text-[#0C1013] sm:size-9 dark:text-[#05FF85]"
                >
                  <Check className="size-4" strokeWidth={2.25} />
                </span>
                <p className="pt-0.5 font-sans text-lg font-semibold leading-snug tracking-[0.02em] text-[#22211F] transition-colors duration-300 group-hover:text-[#049B56] sm:pt-1 sm:text-xl dark:text-white dark:group-hover:text-[#05FF85]">
                  {point}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
