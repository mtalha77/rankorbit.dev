"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { DEDICATED_INDUSTRIES } from "@/components/DedicatedTeam/content";
import { resolveIndustryImage } from "@/components/DedicatedTeam/industry-images";
import { MobileCardCarousel } from "@/components/DedicatedTeam/MobileCardCarousel";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

export function DedicatedIndustries() {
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
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="industries"
      aria-labelledby="dedicated-industries-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={DEDICATED_INDUSTRIES.badge}
            title={DEDICATED_INDUSTRIES.title}
            description={DEDICATED_INDUSTRIES.description}
            titleId="dedicated-industries-heading"
            stackedTitle
          />
        </ScrollReveal>

        <MobileCardCarousel className="gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {DEDICATED_INDUSTRIES.items.map((item, index) => {
            const delayMs = 90 + index * 70;
            const imageSrc = resolveIndustryImage(item.title, index);

            return (
              <li
                key={item.title}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`group relative flex min-h-[20rem] flex-col overflow-hidden rounded-[1.25rem] shadow-[0_14px_36px_-24px_rgba(12,16,19,0.4)] transition-[opacity,transform,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_28px_56px_-22px_rgba(12,16,19,0.5)] motion-reduce:transform-none motion-reduce:opacity-100 sm:min-h-[22rem] ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                {/* Image layer — scale the wrapper for smoother zoom in/out */}
                <div className="absolute inset-0 overflow-hidden">
                  <div
                    className="absolute inset-0 origin-center scale-100 transform-gpu backface-hidden transition-transform duration-[1200ms] ease-in-out will-change-transform group-hover:scale-[1.08] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  >
                    <Image
                      src={imageSrc}
                      alt="" aria-hidden
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-center brightness-[1.05] contrast-[1.05] saturate-[1.08] transition-[filter] duration-500 ease-out group-hover:brightness-[1.15] motion-reduce:transition-none motion-reduce:group-hover:brightness-[1.05]"
                    />
                  </div>
                </div>

                {/* Keep upper image vivid */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[#0C1013]/12 transition-[background-color] duration-500 ease-out group-hover:bg-[#0C1013]/05 motion-reduce:transition-none"
                />

                {/* Soft bottom dark wash — keeps card edge visible */}
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#0C1013]/88 via-[#0C1013]/55 to-transparent transition-opacity duration-500 ease-out group-hover:opacity-90 motion-reduce:transition-none"
                />

                <div className="relative z-10 mt-auto flex flex-col justify-end px-4 pb-3.5 pt-6 sm:px-5 sm:pb-4">
                  <h3 className="font-sans text-2xl font-bold leading-snug tracking-[0.03em] text-white sm:text-[1.75rem] md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-sans text-base leading-[1.45] tracking-[-0.01em] text-white/80 transition-colors duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white/95 sm:text-lg">
                    {item.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </MobileCardCarousel>
      </div>
    </section>
  );
}
