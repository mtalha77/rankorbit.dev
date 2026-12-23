"use client";

import Image from "next/image";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/custom-software/scroll-reveal";

const pillars = [
  {
    title: "Breathe easy",
    copy: "With our plug-and-play development process",
    icon: {
      src: "/client-logos/hexagon.svg",
      width: 47,
      height: 42,
    },
  },
  {
    title: "Pay as you go",
    copy: "Monthly subscription based on how many developers you need",
    icon: {
      src: "/client-logos/asterisc.svg",
      width: 43,
      height: 42,
    },
  },
  {
    title: "Build smarter",
    copy: "We help tighten features based on the product’s business value",
    icon: {
      src: "/client-logos/hourglass.svg",
      width: 43,
      height: 42,
    },
  },
] as const;

export function HireTakesMonths() {
  return (
    <section
      id="hiring-takes-months"
      className="relative z-10 px-4 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-20"
    >
      <div className="relative mx-auto max-w-6xl">
        <ScrollReveal>
          <h2 className="mx-auto max-w-4xl text-center font-heading text-[26px] leading-[1.08] font-black tracking-[-0.04em] text-[#0C1013] sm:text-[44px]">
            Hiring in-house software developers in 2026 takes months.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.12} y={40} className="mx-auto mt-7 max-w-5xl sm:mt-10">
          <div className="overflow-hidden rounded-[16px] shadow-[0_28px_60px_-36px_rgba(12,16,19,0.45)] sm:rounded-[24px]">
            <div className="relative aspect-[16/10] w-full sm:aspect-[16/7] lg:aspect-[2.15/1]">
              <Image
                src="/client-logos/annie-spratt-QckxruozjRg-unsplash.jpg"
                alt="Senior developers collaborating in a modern office"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollRevealStagger
          className="relative mt-10 grid grid-cols-1 gap-8 sm:mt-16 sm:grid-cols-3 sm:gap-8 lg:mt-[72px] lg:gap-10"
          stagger={0.12}
          delay={0.05}
        >
          {pillars.map((pillar, index) => (
            <ScrollRevealItem key={pillar.title}>
              <article className="group flex flex-col items-center px-2 text-center sm:px-4">
                <div
                  className={`hire-pillar-icon ${
                    index === 1
                      ? "hire-pillar-icon-delay-1"
                      : index === 2
                        ? "hire-pillar-icon-delay-2"
                        : ""
                  }`}
                >
                  <Image
                    src={pillar.icon.src}
                    alt="" aria-hidden
                    width={pillar.icon.width}
                    height={pillar.icon.height}
                    className="h-11 w-auto sm:h-14"
                  />
                </div>
                <h3 className="font-feature mt-4 text-[24px] leading-none font-bold tracking-[-0.02em] text-[#0C1013] sm:mt-6 sm:text-[30px]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 max-w-[280px] text-[14px] leading-[1.45] text-[#6B7280] sm:mt-3 sm:max-w-[250px] sm:text-[16px]">
                  {pillar.copy}
                </p>
              </article>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
