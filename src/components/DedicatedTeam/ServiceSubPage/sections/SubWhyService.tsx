"use client";

import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { MobileCardCarousel } from "@/components/DedicatedTeam/MobileCardCarousel";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

export function SubWhyService() {
  const { slug, whyService: data } = useServiceSectionData();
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
      id="why-service"
      aria-labelledby={`${slug}-why-service-heading`}
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={data.badge}
            title={data.title}
            titleId={`${slug}-why-service-heading`}
            stackedTitle
          />
        </ScrollReveal>

        <MobileCardCarousel className="gap-4 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {data.items.map((item, index) => {
            const delayMs = 120 + index * 100;
            const isGreen = index % 2 === 1;

            return (
              <li
                key={item.title}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                  ...(isGreen
                    ? {
                        backgroundImage:
                          "linear-gradient(145deg, #6FD9A0 0%, #2EB87A 40%, #0E7A4F 100%)",
                      }
                    : undefined),
                }}
                className={`group relative flex min-h-[17rem] flex-col overflow-hidden rounded-[1.35rem] p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 sm:min-h-[18.5rem] sm:p-7 ${
                  isGreen ? "text-white" : "bg-[#1a1a1a] text-white"
                } ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                <h3 className="relative z-10 font-sans text-xl font-bold leading-snug tracking-[0.02em] text-white sm:text-[1.35rem]">
                  {item.title}
                </h3>
                <p
                  className={`relative z-10 mt-auto pt-8 font-sans text-base leading-[1.65] tracking-[-0.01em] sm:text-[1.05rem] ${
                    isGreen ? "text-white/90" : "text-white/70"
                  }`}
                >
                  {item.description}
                </p>
              </li>
            );
          })}
        </MobileCardCarousel>
      </div>
    </section>
  );
}
