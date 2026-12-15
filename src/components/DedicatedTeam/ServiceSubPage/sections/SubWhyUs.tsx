"use client";

import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { HOVER_GRADIENT } from "@/components/DedicatedTeam/card-styles";
import { whyCardIcon } from "@/components/DedicatedTeam/service-card-icons";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

export function SubWhyUs() {
  const { slug, whyUs: data } = useServiceSectionData();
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
      id="why-us"
      aria-labelledby={`${slug}-why-us-heading`}
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={data.badge}
            title={data.title}
            align="center"
            titleId={`${slug}-why-us-heading`}
            stackedTitle
          />
        </ScrollReveal>

        {/* Creative: staggered “reason ledger” — offset cards, not a flat grid */}
        <ul className="relative mx-auto grid w-full max-w-[72rem] gap-4 sm:gap-5">
          {data.items.map((item, index) => {
            const delayMs = 90 + index * 130;
            const offset = index % 2 === 1;
            const Icon = whyCardIcon(item.title);

            return (
              <li
                key={item.title}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`group relative transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 ${
                  offset ? "sm:ml-[2%] lg:ml-[3%]" : "sm:mr-[2%] lg:mr-[3%]"
                } ${
                  inView
                    ? "translate-y-0 rotate-0 opacity-100"
                    : "translate-y-12 rotate-1 opacity-0"
                }`}
              >
                <article className="relative overflow-hidden rounded-[1.5rem] border border-zinc-200/80 bg-white shadow-[0_16px_40px_-26px_rgba(12,16,19,0.32)] transition-[border-color,box-shadow] duration-700 hover:border-transparent hover:shadow-[0_28px_56px_-22px_rgba(4,155,86,0.3)] dark:border-white/10 dark:bg-[#141414]">
                  {/* Hover: brand flood from the left */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 origin-left scale-x-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    style={{ backgroundImage: HOVER_GRADIENT }}
                  />

                  <div className="relative z-10 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
                    <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-3">
                      <span
                        style={{
                          transitionDelay: inView
                            ? `${delayMs + 80}ms`
                            : "0ms",
                        }}
                        className={`inline-flex size-12 items-center justify-center rounded-2xl border border-[#049B56]/30 bg-[#F7F6F2] text-[#049B56] transition-[transform,opacity,background-color,border-color,color,box-shadow] duration-700 group-hover:rotate-3 group-hover:scale-110 group-hover:border-white/35 group-hover:bg-white/15 group-hover:text-white group-hover:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.35)] dark:border-[#05FF85]/30 dark:bg-[#0C1013] dark:text-[#05FF85] ${
                          inView
                            ? "scale-100 opacity-100"
                            : "scale-75 opacity-0"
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
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="max-w-xl font-sans text-xl font-bold leading-snug tracking-[0.02em] text-[#22211F] transition-colors duration-700 group-hover:text-white sm:text-2xl dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-3xl font-sans text-base leading-[1.6] tracking-[-0.01em] text-[#757472] transition-colors duration-700 group-hover:text-white/80 sm:text-lg dark:text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
