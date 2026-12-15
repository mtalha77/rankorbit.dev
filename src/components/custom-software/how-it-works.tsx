"use client";

import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/custom-software/scroll-reveal";

const steps = [
  {
    phase: "Discovery",
    title: "Tell us what you need to build.",
    detail: "We map the users, workflows and the right first version.",
    countBg: "#D4890A",
    iconColor: "#B8730A",
  },
  {
    phase: "Prototype",
    title: "See it working before we build it.",
    detail: "A clickable prototype you approve before development starts.",
    countBg: "#3E9BB8",
    iconColor: "#2E7A94",
  },
  {
    phase: "Build",
    title: "Watch it become working software.",
    detail: "A senior squad ships it in stages you can see.",
    countBg: "#7B63D4",
    iconColor: "#5F48B0",
  },
  {
    phase: "Launch",
    title: "Launch it. Own it. Keep improving it.",
    detail: "Live in your cloud and repos. The code and IP are yours.",
    countBg: "#D97868",
    iconColor: "#C45A48",
  },
] as const;

function StepIcon({ phase }: { phase: string }) {
  if (phase === "Discovery") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-10">
        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="m16 16 4.2 4.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (phase === "Prototype") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-10">
        <rect
          x="3.5"
          y="4.5"
          width="17"
          height="13"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="M8 21h8M12 17.5V21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (phase === "Build") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-10">
        <path
          d="M4 18.5 10.5 5.5h3L20 18.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M8 13h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-10">
      <path
        d="M5 19V9.5L12 5l7 4.5V19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.5 19v-5.5h5V19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function HowItWorks({
  overlapTop = false,
  className,
}: {
  overlapTop?: boolean;
  className?: string;
} = {}) {
  return (
    <section
      id="how-it-works"
      className={`relative z-10 px-4 pb-14 sm:px-8 sm:pb-16 ${
        overlapTop
          ? "bg-white pt-28 sm:pt-36"
          : "pt-12 sm:pt-14"
      } ${className ?? ""}`}
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="flex items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-[#0C1013] uppercase">
            <span className="size-1.5 rounded-full bg-[#05FF85]" />
            How it works
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <h2 className="mx-auto mt-3 max-w-3xl text-center font-heading text-[26px] leading-[1.28] font-black tracking-[-0.02em] [word-spacing:0.07em] text-[#0C1013] sm:text-[44px] sm:leading-[1.22]">
            Turn raw concepts to live, working software.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.14}>
          <p className="mx-auto mt-3 max-w-xl text-center text-[15px] leading-[1.5] text-[#555555] sm:text-[16px]">
            A clear plan, a working prototype, then production-ready software you own.
          </p>
        </ScrollReveal>

        <ScrollRevealStagger
          className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6"
          stagger={0.1}
        >
          {steps.map((step, index) => (
            <ScrollRevealItem key={step.phase} y={36} scale={0.96}>
              <div className="group relative min-h-[240px] space-y-3 overflow-hidden rounded-[20px] bg-white p-6 shadow-[0px_0px_15px_rgba(0,0,0,0.09)] transition duration-300 hover:-translate-y-1 hover:shadow-[0px_0px_22px_rgba(0,0,0,0.12)] sm:min-h-[280px] sm:p-8 lg:min-h-[300px] lg:p-9">
                <div
                  className="absolute -top-7 -right-5 size-20 rounded-full sm:size-24 lg:size-28"
                  style={{ backgroundColor: step.countBg }}
                >
                  <p className="absolute bottom-5 left-6 font-heading text-xl font-bold tracking-[-0.03em] text-white sm:bottom-6 sm:left-7 sm:text-2xl lg:bottom-7 lg:left-8 lg:text-[28px]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                </div>

                <div style={{ color: step.iconColor }}>
                  <StepIcon phase={step.phase} />
                </div>

                <p className="pt-1 font-heading text-[18px] font-bold tracking-[-0.02em] text-[#0C1013] sm:text-[22px]">
                  {step.phase}
                </p>

                <h3 className="font-heading text-[17px] leading-[1.2] font-bold tracking-[-0.03em] text-[#0C1013] sm:text-xl">
                  {step.title}
                </h3>
                <p className="text-sm leading-6 text-zinc-500">{step.detail}</p>
              </div>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
