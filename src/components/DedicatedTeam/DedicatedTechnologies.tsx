"use client";

import {
  CloudCog,
  Code2,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { DEDICATED_TECHNOLOGIES } from "@/components/DedicatedTeam/content";
import { MobileCardCarousel } from "@/components/DedicatedTeam/MobileCardCarousel";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { TechStackIcon } from "@/components/DedicatedTeam/tech-stack-icons";
import { sectionPaddingX } from "@/lib/design";

const GROUP_ICONS: Record<string, LucideIcon> = {
  Frontend: Code2,
  Backend: Server,
  Mobile: Smartphone,
  "Cloud & DevOps": CloudCog,
};

export function DedicatedTechnologies() {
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
      id="technologies"
      aria-labelledby="dedicated-tech-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-12 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={DEDICATED_TECHNOLOGIES.badge}
            title={DEDICATED_TECHNOLOGIES.title}
            description={DEDICATED_TECHNOLOGIES.description}
            titleId="dedicated-tech-heading"
            stackedTitle
          />
        </ScrollReveal>

        <MobileCardCarousel
          as="div"
          className="gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5"
        >
          {DEDICATED_TECHNOLOGIES.groups.map((group, index) => {
            const delayMs = 100 + index * 80;
            const Icon = GROUP_ICONS[group.title] ?? Code2;

            return (
              <div
                key={group.title}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`relative flex min-h-[18.5rem] flex-col overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-[0_12px_32px_-24px_rgba(12,16,19,0.2)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 sm:min-h-[16rem] sm:p-5 dark:border-white/10 dark:bg-[#141414] dark:shadow-none ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_at_top,rgba(4,155,86,0.1)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(5,255,133,0.12)_0%,transparent_70%)]"
                />

                <div className="relative z-10 flex items-center gap-3">
                  <span className="inline-flex shrink-0 items-center justify-center text-[#049B56] dark:text-[#05FF85]">
                    <Icon aria-hidden className="size-8 sm:size-8" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-sans text-2xl font-semibold uppercase leading-none tracking-[0.1em] text-[#0C1013] dark:text-white sm:text-2xl">
                    {group.title}
                  </h3>
                </div>

                <span
                  aria-hidden
                  className="relative z-10 mt-5 h-px w-full bg-[#049B56]/55 dark:bg-[#05FF85]/70"
                />

                <ul className="relative z-10 mt-5 flex flex-1 flex-wrap content-start gap-3 sm:gap-2.5">
                  {group.items.map((item, itemIndex) => (
                    <li
                      key={item}
                      style={{
                        transitionDelay: inView
                          ? `${delayMs + 80 + itemIndex * 40}ms`
                          : "0ms",
                      }}
                      className={`inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-transparent px-4 py-2.5 font-sans text-[0.9375rem] font-medium tracking-[0.01em] text-[#0C1013] transition-[opacity,transform,border-color,background-color,color] duration-300 hover:border-[#05FF85] hover:bg-[#05FF85] hover:text-[#0C1013] sm:px-3.5 sm:py-2 sm:text-[0.9375rem] dark:border-[#05FF85]/35 dark:text-white/90 ${
                        inView
                          ? "translate-y-0 opacity-100"
                          : "translate-y-2 opacity-0"
                      }`}
                    >
                      <TechStackIcon name={item} className="size-5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </MobileCardCarousel>
      </div>
    </section>
  );
}
