"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { MVP_WHAT_IS } from "@/components/MvpDevelopment/content";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

export function MvpWhatIs() {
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
      id="what-is"
      aria-labelledby="mvp-what-is-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] pb-16 pt-12 dark:bg-[#0a0a0a] sm:pb-20 sm:pt-14 md:pb-24 md:pt-16"
    >
      <div
        className={`relative mx-auto grid w-full max-w-[100rem] gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-stretch lg:gap-0 ${sectionPaddingX.portfolio}`}
      >
        {/* Left — all copy + points */}
        <div className="flex min-w-0 flex-col justify-start">
          <ScrollReveal>
            <DedicatedSectionHeading
              title={MVP_WHAT_IS.title}
              align="left"
              titleId="mvp-what-is-heading"
              stackedTitle
            />
          </ScrollReveal>

          <div className="mt-6 space-y-4 sm:mt-7">
            {MVP_WHAT_IS.paragraphs.map((paragraph, index) => (
              <ScrollReveal key={paragraph.slice(0, 32)} delay={80 + index * 90}>
                <p className="max-w-xl font-sans text-base leading-[1.7] tracking-[-0.01em] text-[#757472] sm:text-lg dark:text-zinc-400">
                  {paragraph}
                </p>
              </ScrollReveal>
            ))}
          </div>

          <ul className="mt-7 flex flex-col gap-3 sm:mt-8 sm:gap-3.5">
            {MVP_WHAT_IS.points.map((point, index) => {
              const delayMs = 160 + index * 70;

              return (
                <li
                  key={point}
                  style={{
                    transitionDelay: inView ? `${delayMs}ms` : "0ms",
                  }}
                  className={`flex items-center gap-3 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 ${
                    inView
                      ? "translate-x-0 opacity-100"
                      : "translate-x-4 opacity-0"
                  }`}
                >
                  <span
                    aria-hidden
                    className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#05FF85]/15 text-[#049B56] dark:text-[#05FF85]"
                  >
                    <Check className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <p className="font-sans text-base font-semibold leading-snug tracking-[0.02em] text-[#22211F] sm:text-lg dark:text-white">
                    {point}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right — section visual */}
        <div
          className={`relative min-h-[22rem] w-full overflow-hidden rounded-[1.5rem] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[28rem] lg:h-full lg:min-h-[32rem] ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <Image
            src="/mvp/what-is.jpg"
            alt="Founder and engineer reviewing an MVP prototype"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-center"
            priority={false}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C1013]/35 via-transparent to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
