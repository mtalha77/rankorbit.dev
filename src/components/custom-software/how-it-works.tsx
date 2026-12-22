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

/** Extra detail shown in the detailed (industries) layout. All points come from our standing offer. */
const stepDetails: Record<string, { tag: string; gets: readonly string[] }> = {
  Discovery: {
    tag: "1 to 2 weeks",
    gets: ["Users and workflows mapped", "Scope for the right first version", "Fixed discovery price"],
  },
  Prototype: {
    tag: "You approve it first",
    gets: ["Clickable screens of your product", "Changes made before any code", "Your sign-off starts the build"],
  },
  Build: {
    tag: "Month to month",
    gets: ["Senior PM, design, engineering, QA and DevOps", "Staged releases you can try", "Around 1 to 2 hours a week from you"],
  },
  Launch: {
    tag: "Yours from day one",
    gets: ["Live in your cloud and repos", "Code and IP are yours", "The same team keeps improving it"],
  },
};

function DetailedSteps() {
  return (
    <ScrollRevealStagger
      className="relative mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
      stagger={0.1}
    >
      {steps.map((step, index) => {
        const extra = stepDetails[step.phase];
        return (
          <ScrollRevealItem key={step.phase} y={36} scale={0.96} className="relative">
            {/* connector to the next step */}
            {index < steps.length - 1 ? (
              <span
                aria-hidden
                className="pointer-events-none absolute top-[26px] left-[52px] hidden h-px w-[calc(100%+1.5rem-52px)] bg-gradient-to-r from-[#05FF85] to-[#05FF85]/15 lg:block"
              />
            ) : null}
            <div className="relative flex items-center gap-3">
              <span className="relative z-10 flex size-[52px] shrink-0 items-center justify-center rounded-full border border-[#05FF85] bg-[#0a0a0a] font-heading text-[19px] font-bold text-[#05FF85] shadow-[0_0_24px_-6px_rgba(5,255,133,0.7)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="relative z-10 rounded-full border border-[#05FF85]/40 bg-[#0a0a0a] px-3 py-1 text-[13px] font-semibold text-[#b9ffdc] lg:ml-auto">
                {extra.tag}
              </span>
            </div>

            <div className="group mt-5 flex h-[calc(100%-72px)] flex-col rounded-[22px] border border-white/12 bg-[#141414] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#05FF85]/60 hover:shadow-[0_24px_60px_-36px_rgba(5,255,133,0.6)] sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-[#05FF85]/12 text-[#05FF85] [&_svg]:size-7">
                  <StepIcon phase={step.phase} />
                </span>
                <p className="font-heading text-[22px] font-bold tracking-[-0.02em] text-white">
                  {step.phase}
                </p>
              </div>

              <h3 className="font-heading mt-5 text-[20px] leading-[1.25] font-bold tracking-[-0.02em] text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-[16px] leading-[1.55] text-[#d1d1d8]">{step.detail}</p>

              <p className="mt-6 border-t border-white/10 pt-4 text-[12px] font-semibold tracking-[0.16em] text-[#05FF85] uppercase">
                You get
              </p>
              <ul className="mt-3 space-y-2.5">
                {extra.gets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] leading-snug text-white">
                    <svg viewBox="0 0 20 20" aria-hidden className="mt-0.5 size-[18px] shrink-0 text-[#05FF85]">
                      <path
                        d="m5 10.5 3.2 3.2L15 6.8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollRevealItem>
        );
      })}
    </ScrollRevealStagger>
  );
}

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
  detailed = false,
}: {
  overlapTop?: boolean;
  className?: string;
  /** Timeline layout with what you get at each step. */
  detailed?: boolean;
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

        {detailed ? (
          <DetailedSteps />
        ) : (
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
        )}
      </div>
    </section>
  );
}
