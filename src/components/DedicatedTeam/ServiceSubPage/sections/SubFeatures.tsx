"use client";

import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { HOVER_GRADIENT } from "@/components/DedicatedTeam/card-styles";
import { featureCardIcon } from "@/components/DedicatedTeam/service-card-icons";
import { MobileCardCarousel } from "@/components/DedicatedTeam/MobileCardCarousel";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

export function SubFeatures() {
  const { slug, features: data } = useServiceSectionData();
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
      id="features"
      aria-labelledby={`${slug}-features-heading`}
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
    >

      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={data.badge}
            title={data.title}
            titleId={`${slug}-features-heading`}
            stackedTitle
          />
        </ScrollReveal>

        <MobileCardCarousel className="gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {data.items.map((item, index) => {
            const delayMs = 100 + index * 80;
            const Icon = featureCardIcon(item.title);
            return (
              <li
                key={item.title}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`group relative flex min-h-[17.5rem] flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-[0_10px_28px_-22px_rgba(12,16,19,0.22)] transition-[opacity,transform,border-color,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#049B56]/40 hover:shadow-[0_28px_52px_-22px_rgba(4,155,86,0.28)] motion-reduce:transform-none motion-reduce:opacity-100 sm:min-h-[19.5rem] sm:p-7 dark:border-white/10 dark:bg-[#141414] dark:hover:border-[#05FF85]/45 dark:hover:bg-[#1a1f22] dark:hover:shadow-[0_28px_52px_-22px_rgba(12,16,19,0.45)] ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                {/* Static: soft corner wash */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 top-0 size-36 rounded-full bg-[radial-gradient(circle,rgba(5,255,133,0.12)_0%,transparent_70%)] opacity-70 transition-opacity duration-300 group-hover:opacity-0 dark:opacity-40"
                />

                {/* Light hover: brand green flood (avoids harsh black fill) */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 dark:hidden"
                  style={{ backgroundImage: HOVER_GRADIENT }}
                />

                {/* Dark hover: diagonal lime sheen */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-[1] hidden -translate-x-full bg-[linear-gradient(115deg,transparent_20%,rgba(5,255,133,0.28)_45%,rgba(5,255,133,0.1)_55%,transparent_75%)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 dark:block"
                />

                {/* Dark hover: bottom glow bloom */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] hidden h-24 translate-y-4 bg-[radial-gradient(ellipse_at_bottom,rgba(5,255,133,0.38)_0%,transparent_70%)] opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 dark:block"
                />

                <span
                  style={{
                    transitionDelay: inView ? `${delayMs + 70}ms` : "0ms",
                  }}
                  className={`relative z-10 inline-flex size-12 items-center justify-center rounded-full border border-[#049B56]/30 bg-[#F7F6F2] text-[#049B56] transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 group-hover:scale-105 group-hover:border-white/40 group-hover:bg-white/15 group-hover:text-white group-hover:shadow-[0_0_0_6px_rgba(255,255,255,0.1)] dark:border-[#05FF85]/30 dark:bg-[#0C1013] dark:text-[#05FF85] dark:group-hover:border-[#05FF85]/60 dark:group-hover:bg-[#05FF85]/20 dark:group-hover:text-[#05FF85] dark:group-hover:shadow-[0_0_0_6px_rgba(5,255,133,0.16)] ${
                    inView ? "scale-100 opacity-100" : "scale-75 opacity-0"
                  }`}
                >
                  {Icon ? (
                    <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                  ) : null}
                </span>

                <div className="relative z-10 mt-auto flex w-full flex-col pt-5">
                  <h3 className="flex min-h-[3.5rem] items-end font-sans text-xl font-bold leading-snug tracking-[0.04em] text-[#22211F] transition-colors duration-300 group-hover:text-white sm:min-h-[4rem] sm:text-2xl dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 min-h-[5.1rem] font-sans text-base leading-[1.7] tracking-[-0.01em] text-[#757472] transition-colors duration-300 group-hover:text-zinc-200 sm:min-h-[5.95rem] sm:text-lg dark:text-zinc-400 dark:group-hover:text-zinc-200">
                    {item.description}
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
