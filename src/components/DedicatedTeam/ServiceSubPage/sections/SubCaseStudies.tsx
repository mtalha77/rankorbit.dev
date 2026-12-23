"use client";

import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { resolveIndustryImage } from "@/components/DedicatedTeam/industry-images";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

/** Vertical stagger matching Dedicated Team Case Studies: high / low / mid. */
const CARD_OFFSET = ["mt-0", "mt-10 sm:mt-16 lg:mt-20", "mt-5 sm:mt-8 lg:mt-10"] as const;

export function SubCaseStudies() {
  const { slug, caseStudies: data } = useServiceSectionData();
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
      id="case-studies"
      aria-labelledby={`${slug}-cases-heading`}
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-12 md:gap-16 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <div className="flex w-full flex-col">
            <h2
              id={`${slug}-cases-heading`}
              className="w-full font-sans text-[clamp(2.75rem,7vw,5.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.02em]"
            >
              <span className="block text-[#0C1013] dark:text-white">See all</span>
              <span className="block text-[#B0AEA8] dark:text-zinc-500">
                {data.title}
              </span>
            </h2>
            {data.description ? (
              <p className="mt-5 max-w-2xl font-sans text-base leading-[1.65] tracking-[-0.01em] text-[#757472] dark:text-zinc-400 sm:text-lg">
                {data.description}
              </p>
            ) : null}
          </div>
        </ScrollReveal>

        <ul className="grid gap-10 sm:gap-8 lg:grid-cols-3 lg:items-start lg:gap-8 xl:gap-10">
          {data.items.map((item, index) => {
            const delayMs = 100 + index * 110;
            const imageSrc = item.image ?? resolveIndustryImage(item.title, index);
            const offset = CARD_OFFSET[index] ?? "mt-0";

            return (
              <li
                key={item.title}
                style={{
                  transitionDelay: inView ? `${delayMs}ms` : "0ms",
                }}
                className={`${offset} transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 ${
                  inView
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >
                <article className="flex flex-col">
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[1.35rem] sm:rounded-[1.5rem]">
                    <Image
                      src={imageSrc}
                      alt={item.image ? `${item.title} project screenshot` : ""}
                      aria-hidden={item.image ? undefined : true}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-center"
                    />
                  </div>

                  <h3 className="mt-5 font-sans text-lg font-bold uppercase leading-snug tracking-[0.04em] text-[#0C1013] dark:text-white sm:mt-6 sm:text-xl">
                    {item.href !== "/projects" ? (
                      <Link href={item.href} className="underline-offset-4 hover:underline">
                        {item.title}
                      </Link>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <p className="mt-2.5 max-w-sm font-sans text-sm leading-[1.65] tracking-[-0.01em] text-[#8A8780] dark:text-zinc-400 sm:text-base">
                    {item.summary}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>

        <div className="flex justify-center">
          <Link
            href={data.cta.href}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#0C1013]/15 bg-[#0C1013] px-6 py-3 font-sans text-sm font-semibold tracking-[-0.01em] text-white transition-colors hover:bg-[#05FF85] hover:text-[#0C1013] dark:border-white/20 dark:bg-white dark:text-[#0C1013] dark:hover:bg-[#05FF85]"
          >
            {data.cta.label}
            <ArrowUpRight className="size-4" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
