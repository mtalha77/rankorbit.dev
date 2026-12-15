"use client";

import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { HOVER_GRADIENT } from "@/components/DedicatedTeam/card-styles";
import { engagementCardIcon } from "@/components/DedicatedTeam/service-card-icons";
import { MobileCardCarousel } from "@/components/DedicatedTeam/MobileCardCarousel";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

export function SubEngagement() {
  const { slug, engagement: data } = useServiceSectionData();
  const MVP_SERVICES_SECTION = { badge: data.badge, title: data.title, description: data.description };
  const MVP_SERVICES = data.items;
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
      id="engagement"
      aria-labelledby={`${slug}-engagement-heading`}
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={MVP_SERVICES_SECTION.badge}
            title={MVP_SERVICES_SECTION.title}
            description={MVP_SERVICES_SECTION.description}
            titleId={`${slug}-engagement-heading`}
            stackedTitle
          />
        </ScrollReveal>

        <MobileCardCarousel className="gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
          {MVP_SERVICES.map((service, index) => {
            const delayMs = 90 + index * 70;
            const Icon = engagementCardIcon(service.label);
            return (
              <li
                key={service.href}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`motion-reduce:transform-none motion-reduce:opacity-100 ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                } transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]`}
              >
                <article
                  className="group relative flex h-full min-h-[19.5rem] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-[#F7F6F2] p-6 shadow-[0_10px_28px_-22px_rgba(12,16,19,0.22)] transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-transparent hover:shadow-[0_28px_52px_-22px_rgba(4,155,86,0.32)] sm:min-h-[21.5rem] sm:p-7 dark:border-white/10 dark:bg-[#141414]"
                >
                  {/* Static: corner glow */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -left-8 -bottom-8 size-32 rounded-full bg-[radial-gradient(circle,rgba(5,255,133,0.14)_0%,transparent_70%)] transition-opacity duration-300 group-hover:opacity-0 dark:opacity-50"
                  />

                  {/* Hover: panel rises from bottom */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 translate-y-[101%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                    style={{ backgroundImage: HOVER_GRADIENT }}
                  />

                  <span
                    style={{
                      transitionDelay: inView ? `${delayMs + 60}ms` : "0ms",
                    }}
                    className={`relative z-10 inline-flex size-12 items-center justify-center rounded-xl border border-[#049B56]/30 bg-white/90 text-[#049B56] transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-300 group-hover:scale-105 group-hover:border-white/40 group-hover:bg-white/15 group-hover:text-white group-hover:shadow-[0_0_0_6px_rgba(255,255,255,0.08)] dark:border-[#05FF85]/30 dark:bg-[#0C1013]/70 dark:text-[#05FF85] ${
                      inView ? "scale-100 opacity-100" : "scale-75 opacity-0"
                    }`}
                  >
                    <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                  </span>

                  <div className="relative z-10 mt-auto flex w-full flex-col pt-5">
                    <h3 className="flex min-h-[3.25rem] items-end font-sans text-xl font-bold leading-snug tracking-[0.04em] text-[#22211F] transition-colors duration-300 group-hover:text-white sm:min-h-[3.5rem] sm:text-[1.375rem] dark:text-white">
                      {service.label}
                    </h3>
                    <p className="mt-3 min-h-[5.1rem] font-sans text-base leading-[1.7] tracking-[-0.01em] text-[#757472] transition-colors duration-300 group-hover:text-white/85 sm:min-h-[5.4rem] sm:text-[1.0625rem] dark:text-zinc-400 dark:group-hover:text-white/80">
                      {service.description}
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
