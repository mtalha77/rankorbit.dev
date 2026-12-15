"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ABOUT_PAGE } from "@/components/AboutPage/content";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { BOOK_HREF } from "@/components/Header/nav-links";
import { sectionPaddingX } from "@/lib/design";

/** Short audience fit — three columns with vertical dividers on desktop. */
export function AboutWhoFor() {
  const { whoFor } = ABOUT_PAGE;
  const listRef = useRef<HTMLUListElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = listRef.current;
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
      id="who-for"
      aria-labelledby="about-who-for-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={whoFor.badge}
            title={whoFor.title}
            description={whoFor.description}
            titleId="about-who-for-heading"
            stackedTitle
            align="left"
          />
        </ScrollReveal>

        <ul
          ref={listRef}
          className="grid w-full grid-cols-1 border-y border-zinc-200/90 text-left dark:border-white/10 md:grid-cols-3 md:border-y-0"
        >
          {whoFor.items.map((item, index) => {
            const delayMs = 80 + index * 110;
            const n = String(index + 1).padStart(2, "0");

            return (
              <li
                key={item.id}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`border-b border-zinc-200/90 py-8 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] last:border-b-0 motion-reduce:transform-none motion-reduce:opacity-100 dark:border-white/10 sm:py-9 md:border-b-0 md:py-2 md:pr-8 lg:pr-10 xl:pr-12 ${
                  index > 0
                    ? "md:border-l md:border-zinc-200/90 md:pl-8 dark:md:border-white/10 lg:pl-10 xl:pl-12"
                    : "md:pl-0"
                } ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                <div className="flex items-start gap-5 text-left sm:gap-6 md:gap-7">
                  <span className="shrink-0 pt-1 font-sans text-sm font-semibold tracking-[0.14em] text-[#049B56] dark:text-[#05FF85]">
                    {n}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-sans text-xl font-bold tracking-[0.03em] text-[#22211F] sm:text-2xl dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 font-sans text-base leading-[1.7] tracking-[-0.01em] text-[#757472] sm:text-lg dark:text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <ScrollReveal delay={120}>
          <div className="flex w-full flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-start sm:gap-6">
            <p className="max-w-md font-sans text-base text-[#757472] dark:text-zinc-400">
              {whoFor.closing}
            </p>
            <Link
              href={BOOK_HREF}
              className="cssbuttons-io inline-flex h-12 w-full max-w-[280px] shrink-0 items-center justify-center self-center px-7 text-[16px] font-semibold sm:h-14 sm:w-auto sm:min-w-[160px] sm:self-auto sm:text-[17px]"
            >
              <span>Book a Call</span>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
