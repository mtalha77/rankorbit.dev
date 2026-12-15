"use client";

import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { HOVER_GRADIENT } from "@/components/DedicatedTeam/card-styles";
import { pricingCardIcon } from "@/components/DedicatedTeam/service-card-icons";
import { MobileCardCarousel } from "@/components/DedicatedTeam/MobileCardCarousel";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

export function SubPricing() {
  const { slug, pricing: data } = useServiceSectionData();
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
      id="pricing"
      aria-labelledby={`${slug}-pricing-heading`}
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={data.badge}
            title={data.title}
            description={data.description}
            titleId={`${slug}-pricing-heading`}
            stackedTitle
          />
        </ScrollReveal>

        <MobileCardCarousel className="gap-5 sm:gap-5 lg:grid-cols-3 lg:items-stretch lg:gap-6">
          {data.models.map((model, index) => {
            const featured = index === 1;
            const delayMs = 90 + index * 130;
            const fromLeft = index % 2 === 0;
            const Icon = pricingCardIcon(model.title);

            return (
              <li
                key={model.title}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`group relative flex flex-col overflow-hidden rounded-[1.35rem] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 ${
                  inView
                    ? "translate-x-0 translate-y-0 opacity-100"
                    : fromLeft
                      ? "-translate-x-10 translate-y-4 opacity-0"
                      : "translate-x-10 translate-y-4 opacity-0"
                }`}
              >
                <article
                  style={
                    featured
                      ? {
                          backgroundImage:
                            "linear-gradient(145deg, #6FD9A0 0%, #2EB87A 40%, #0E7A4F 100%)",
                        }
                      : undefined
                  }
                  className={`relative flex h-full min-h-[20rem] flex-col overflow-hidden rounded-[1.35rem] p-6 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)] sm:min-h-[22rem] sm:p-7 ${
                    featured
                      ? "border border-transparent text-white"
                      : "border border-zinc-200/90 bg-[#F7F6F2] shadow-[0_12px_32px_-22px_rgba(12,16,19,0.25)] dark:border-white/10 dark:bg-[#141414]"
                  }`}
                >
                  {/* Static: soft corner wash */}
                  {!featured && (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -right-12 -top-10 size-40 rounded-full bg-[radial-gradient(circle,rgba(5,255,133,0.12)_0%,transparent_70%)] transition-opacity duration-400 group-hover:opacity-0 dark:opacity-40"
                    />
                  )}

                  {/* Hover: brand flood */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-400 group-hover:opacity-100"
                    style={{ backgroundImage: HOVER_GRADIENT }}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span
                      style={{
                        transitionDelay: inView ? `${delayMs + 80}ms` : "0ms",
                      }}
                      className={`inline-flex size-12 items-center justify-center rounded-full border transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-500 ${
                        featured
                          ? "border-white/40 bg-white/15 text-white group-hover:border-white/50 group-hover:bg-white/20"
                          : "border-[#049B56]/30 bg-white text-[#049B56] group-hover:border-white/40 group-hover:bg-white/15 group-hover:text-white dark:border-[#05FF85]/30 dark:bg-[#0C1013] dark:text-[#05FF85]"
                      } ${
                        inView
                          ? "scale-100 opacity-100"
                          : "scale-50 opacity-0"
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

                    {featured && (
                      <span className="rounded-full border border-white/40 bg-white/15 px-3 py-1 font-sans text-[0.65rem] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-300 group-hover:border-white/50 group-hover:bg-white/20">
                        Most common
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 mt-auto flex w-full flex-col pt-6">
                    <h3
                      className={`flex min-h-[3.5rem] items-end font-sans text-xl font-bold leading-snug tracking-[0.03em] transition-colors duration-300 sm:min-h-[4rem] sm:text-2xl ${
                        featured
                          ? "text-white"
                          : "text-[#22211F] group-hover:text-white dark:text-white"
                      }`}
                    >
                      {model.title}
                    </h3>

                    <p
                      className={`mt-1.5 min-h-[2.75rem] font-sans text-xl font-semibold leading-snug tracking-[0.01em] transition-[color,transform] duration-300 group-hover:translate-x-0.5 sm:min-h-[3.25rem] sm:text-2xl ${
                        featured
                          ? "text-white group-hover:text-white"
                          : "text-[#049B56] group-hover:text-white dark:text-[#05FF85]"
                      }`}
                    >
                      {model.detail}
                    </p>

                    <p
                      className={`mt-3 min-h-[5.1rem] font-sans text-base leading-[1.7] tracking-[-0.01em] transition-colors duration-300 sm:min-h-[5.95rem] sm:text-lg ${
                        featured
                          ? "text-white/90 group-hover:text-white/85"
                          : "text-[#757472] group-hover:text-white/80 dark:text-zinc-400"
                      }`}
                    >
                      {model.note}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </MobileCardCarousel>
      </div>
    </section>
  );
}
