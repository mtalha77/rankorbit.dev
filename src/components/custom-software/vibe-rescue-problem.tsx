"use client";

import Image from "next/image";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/custom-software/scroll-reveal";

const pillars = [
  {
    title: "It demos, then breaks",
    copy: "Happy paths work in a walkthrough. Auth, payments, edge cases, and real traffic do not.",
    icon: {
      src: "/client-logos/hexagon.svg",
      width: 47,
      height: 42,
    },
  },
  {
    title: "No real architecture",
    copy: "AI stacked patterns with no source of truth. Nobody owns the design decisions.",
    icon: {
      src: "/client-logos/asterisc.svg",
      width: 43,
      height: 42,
    },
  },
  {
    title: "You can’t hire into this",
    copy: "Senior engineers refuse the repo. Juniors make the spaghetti worse.",
    icon: {
      src: "/client-logos/hourglass.svg",
      width: 43,
      height: 42,
    },
  },
  {
    title: "Buyers can smell it",
    copy: "Security gaps, uptime risk, and unclear IP ownership show up in diligence.",
    icon: {
      src: "/client-logos/hexagon.svg",
      width: 47,
      height: 42,
    },
  },
] as const;

export function VibeRescueProblem() {
  return (
    <section
      id="the-problem"
      className="relative z-10 px-4 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-20"
    >
      <div className="relative mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="flex items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-[#0C1013] uppercase">
            <span className="size-1.5 rounded-full bg-[#05FF85]" />
            The problem
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.06}>
          <h2 className="mx-auto mt-3 max-w-4xl text-center font-heading text-[26px] leading-[1.12] font-black tracking-[-0.04em] text-[#0C1013] sm:text-[44px]">
            Vibe coding ships demos. Production needs engineering.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] leading-[1.55] text-[#555555] sm:text-[17px]">
            Fast AI scaffolding gets you a prototype. Getting to software you can
            run, secure, and own is a different job.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.12} y={40} className="mx-auto mt-7 max-w-5xl sm:mt-10">
          <div className="overflow-hidden rounded-[16px] shadow-[0_28px_60px_-36px_rgba(12,16,19,0.45)] sm:rounded-[24px]">
            <div className="relative aspect-[16/10] w-full sm:aspect-[16/7] lg:aspect-[2.15/1]">
              <Image
                src="/client-logos/annie-spratt-QckxruozjRg-unsplash.jpg"
                alt="Engineers reviewing code together"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollRevealStagger
          className="relative mt-10 grid grid-cols-1 gap-8 sm:mt-14 sm:grid-cols-2 sm:gap-8 lg:mt-16 lg:grid-cols-4 lg:gap-6"
          stagger={0.1}
          delay={0.05}
        >
          {pillars.map((pillar) => (
            <ScrollRevealItem key={pillar.title}>
              <article className="flex flex-col items-center px-2 text-center sm:px-3">
                <Image
                  src={pillar.icon.src}
                  alt="" aria-hidden
                  width={pillar.icon.width}
                  height={pillar.icon.height}
                  className="h-11 w-auto sm:h-12"
                />
                <h3 className="mt-4 font-heading text-[20px] leading-none font-bold tracking-[-0.02em] text-[#0C1013] sm:mt-5 sm:text-[22px]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 max-w-[260px] text-[14px] leading-[1.45] text-[#6B7280] sm:text-[15px]">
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
