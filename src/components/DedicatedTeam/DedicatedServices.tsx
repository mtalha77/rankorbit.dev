"use client";

/**
 * From Uiverse.io by jubayer-10 - https://uiverse.io/jubayer-10/white-catfish-8
 * MIT License, Copyright (c) jubayer-10 (MD Jubayer Hossain)
 */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import {
  DEDICATED_SERVICES_SECTION,
  DEDICATED_SUB_SERVICES,
} from "@/components/DedicatedTeam/content";
import { MobileCardCarousel } from "@/components/DedicatedTeam/MobileCardCarousel";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

/** Brand / service icons matched to each dedicated sub-service card. */
const SERVICE_ICON_BY_HREF: Record<string, string> = {
  "/hire-react-developers": "/custom-software/tech/react.svg",
  "/hire-full-stack-developers": "/custom-software/tech/typescript.svg",
  "/next-js-development": "/custom-software/tech/nextjs.svg",
  "/react-development": "/custom-software/tech/react.svg",
  "/node-js-development": "/custom-software/tech/nodejs.svg",
  "/react-native-development": "/custom-software/tech/react.svg",
  "/python-development": "/custom-software/tech/python.svg",
};

export function DedicatedServices() {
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
      id="services"
      aria-labelledby="dedicated-services-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={DEDICATED_SERVICES_SECTION.badge}
            title={DEDICATED_SERVICES_SECTION.title}
            description={DEDICATED_SERVICES_SECTION.description}
            titleId="dedicated-services-heading"
            stackedTitle
          />
        </ScrollReveal>

        <MobileCardCarousel className="gap-3 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 lg:gap-3 xl:grid-cols-4">
          {DEDICATED_SUB_SERVICES.map((service, index) => {
            const delayMs = 90 + index * 70;
            const number = String(index + 1).padStart(2, "0");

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
                <Link
                  href={service.href}
                  className="group relative flex h-full min-h-[19rem] flex-col space-y-3 overflow-hidden border border-zinc-200/80 bg-white p-9 shadow-[0px_0px_15px_rgba(0,0,0,0.09)] transition-[box-shadow,transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[#05FF85]/50 hover:shadow-[0px_8px_24px_rgba(5,255,133,0.18)] sm:min-h-[20.5rem] dark:border-white/10 dark:bg-[#141414] dark:shadow-[0px_0px_15px_rgba(0,0,0,0.35)] dark:hover:border-[#05FF85]/40 dark:hover:shadow-[0px_8px_24px_rgba(5,255,133,0.12)]"
                >
                  {/* Corner index badge — expands to fill card on hover (Benefits green) */}
                  <div className="pointer-events-none absolute -right-5 -top-7 z-0 size-24">
                    <div
                      aria-hidden
                      className="size-full origin-center scale-100 rounded-full bg-[#05FF85] transition-transform duration-[900ms] ease-[cubic-bezier(0.33,1,0.32,1)] group-hover:scale-[14] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <p className="absolute bottom-6 left-7 font-sans text-2xl text-[#0C1013] transition-opacity duration-500 ease-out group-hover:opacity-0">
                      {number}
                    </p>
                  </div>

                  <div className="relative z-10 flex size-12 items-center justify-center">
                    <Image
                      src={
                        SERVICE_ICON_BY_HREF[service.href] ??
                        "/services/code.svg"
                      }
                      alt="" aria-hidden
                      width={48}
                      height={48}
                      className="size-12 object-contain transition-[filter] duration-700 ease-out [filter:brightness(0)_saturate(100%)_invert(42%)_sepia(98%)_saturate(500%)_hue-rotate(105deg)_brightness(95%)_contrast(95%)] group-hover:brightness-0 group-hover:invert-0 dark:[filter:brightness(0)_saturate(100%)_invert(78%)_sepia(48%)_saturate(550%)_hue-rotate(95deg)_brightness(105%)_contrast(105%)] dark:group-hover:brightness-0 dark:group-hover:invert-0"
                    />
                  </div>

                  <h3 className="relative z-10 font-sans text-xl font-bold leading-snug tracking-[0.02em] text-[#22211F] transition-colors duration-700 ease-out group-hover:text-[#0C1013] dark:text-white dark:group-hover:text-[#0C1013]">
                    {service.label}
                  </h3>
                  <p className="relative z-10 flex-1 font-sans text-sm leading-6 text-zinc-500 transition-colors duration-700 ease-out group-hover:text-[#0C1013]/75 dark:text-zinc-400 dark:group-hover:text-[#0C1013]/75">
                    {service.description}
                  </p>
                </Link>
              </li>
            );
          })}
        </MobileCardCarousel>
      </div>
    </section>
  );
}
