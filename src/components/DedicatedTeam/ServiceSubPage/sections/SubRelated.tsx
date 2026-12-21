"use client";

import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import Link from "next/link";
import { VelocityTilt } from "@/components/motion/VelocityTilt";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { MobileCardCarousel } from "@/components/DedicatedTeam/MobileCardCarousel";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

export function SubRelated() {
  const { slug, relatedServices: MVP_RELATED_SERVICES, resources: MVP_RESOURCES } = useServiceSectionData();
  const servicesRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [resourcesInView, setResourcesInView] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setInView(true);
      setResourcesInView(true);
      return;
    }

    const observers: IntersectionObserver[] = [];

    const watch = (
      el: HTMLElement | null,
      onHit: () => void,
    ) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            onHit();
            observer.disconnect();
          }
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
      );
      observer.observe(el);
      observers.push(observer);
    };

    watch(servicesRef.current, () => setInView(true));
    watch(resourcesRef.current, () => setResourcesInView(true));

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section
      aria-label="Related services and resources"
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-16 md:gap-20 ${sectionPaddingX.portfolio}`}
      >
        <div
          ref={servicesRef}
          id="related-services"
          className="scroll-mt-28"
        >
          <ScrollReveal>
            <DedicatedSectionHeading
              badge={MVP_RELATED_SERVICES.badge}
              title={MVP_RELATED_SERVICES.title}
              titleId={`${slug}-related-services-heading`}
              stackedTitle
            />
          </ScrollReveal>

          <MobileCardCarousel
            wrapperClassName="mt-8"
            className="gap-5 sm:grid-cols-3 sm:gap-5 lg:gap-6"
          >
            {MVP_RELATED_SERVICES.items.map((item, index) => {
              const delayMs = 100 + index * 110;
              const isColorful = index === 1;

              return (
                <li
                  key={item.href}
                  style={{
                    transitionDelay: inView ? `${delayMs}ms` : "0ms",
                  }}
                  className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 ${
                    inView
                      ? "translate-y-0 opacity-100"
                      : "translate-y-10 opacity-0"
                  }`}
                >
                  <VelocityTilt className="h-full">
                    <Link
                      href={item.href}
                      className={`relative flex h-full min-h-[14rem] flex-col overflow-hidden rounded-[1.35rem] p-6 shadow-[0_12px_32px_-22px_rgba(12,16,19,0.25)] sm:min-h-[15.5rem] sm:p-7 ${
                        isColorful
                          ? "border border-transparent bg-[#05FF85]"
                          : "border border-zinc-200/90 bg-white"
                      }`}
                    >
                      <h3
                        className={`relative z-10 font-sans text-xl font-bold leading-snug tracking-[0.03em] sm:text-2xl ${
                          isColorful ? "text-[#0C1013]" : "text-[#22211F]"
                        }`}
                      >
                        {item.label}
                      </h3>
                      <p
                        className={`relative z-10 mt-3 flex-1 font-sans text-base leading-[1.7] tracking-[-0.01em] sm:text-lg ${
                          isColorful ? "text-[#0C1013]/75" : "text-[#757472]"
                        }`}
                      >
                        {item.description}
                      </p>

                      <span
                        className={`relative z-10 mt-5 inline-flex items-center gap-1.5 font-sans text-base font-medium ${
                          isColorful ? "text-[#0C1013]" : "text-[#049B56]"
                        }`}
                      >
                        Explore
                        <span aria-hidden>→</span>
                      </span>
                    </Link>
                  </VelocityTilt>
                </li>
              );
            })}
          </MobileCardCarousel>
        </div>

        <div
          ref={resourcesRef}
          id="related-resources"
          className="scroll-mt-28"
        >
          <ScrollReveal>
            <DedicatedSectionHeading
              badge={MVP_RESOURCES.badge}
              title={MVP_RESOURCES.title}
              description={MVP_RESOURCES.description}
              titleId={`${slug}-resources-heading`}
              stackedTitle
            />
          </ScrollReveal>

          <MobileCardCarousel
            wrapperClassName="mt-8"
            className="gap-5 sm:grid-cols-3 sm:gap-5 lg:gap-6"
          >
            {MVP_RESOURCES.items.map((item, index) => {
              const delayMs = 90 + index * 110;
              const isColorful = index === 0 || index === 2;

              return (
                <li
                  key={item.label}
                  style={{
                    transitionDelay: resourcesInView ? `${delayMs}ms` : "0ms",
                  }}
                  className={`transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:blur-none ${
                    resourcesInView
                      ? "translate-y-0 opacity-100 blur-0"
                      : "translate-y-10 opacity-0 blur-[4px]"
                  }`}
                >
                  <VelocityTilt className="h-full">
                    <Link
                      href={item.href}
                      className={`relative flex h-full min-h-[15rem] flex-col overflow-hidden rounded-[1.35rem] p-6 shadow-[0_16px_40px_-24px_rgba(12,16,19,0.45)] sm:min-h-[16.5rem] sm:p-7 ${
                        isColorful
                          ? "border border-transparent bg-[#05FF85]"
                          : "border border-zinc-200/80 bg-white"
                      }`}
                    >
                      <span
                        className={`relative z-10 inline-flex w-fit rounded-full border px-2.5 py-1 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.16em] ${
                          isColorful
                            ? "border-[#0C1013]/25 bg-[#0C1013]/10 text-[#0C1013]"
                            : "border-[#049B56]/30 bg-[#049B56]/10 text-[#049B56]"
                        }`}
                      >
                        {item.meta}
                      </span>

                      <h3
                        className={`relative z-10 mt-5 font-sans text-xl font-bold leading-snug tracking-[0.03em] sm:text-[1.35rem] ${
                          isColorful ? "text-[#0C1013]" : "text-[#22211F]"
                        }`}
                      >
                        {item.label}
                      </h3>

                      <span
                        className={`relative z-10 mt-auto inline-flex items-center gap-2 pt-8 font-sans text-sm font-semibold tracking-[0.04em] ${
                          isColorful ? "text-[#0C1013]" : "text-[#049B56]"
                        }`}
                      >
                        Read article
                        <span aria-hidden>→</span>
                      </span>
                    </Link>
                  </VelocityTilt>
                </li>
              );
            })}
          </MobileCardCarousel>
        </div>
      </div>
    </section>
  );
}
