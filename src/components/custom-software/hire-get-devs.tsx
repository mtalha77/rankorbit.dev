"use client";

import { OpenHireConnectButton } from "@/components/custom-software/hire-connect-provider";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/custom-software/scroll-reveal";

const people = [
  {
    role: "Software developers",
    avatar: "/custom-software/avatars/cutouts/avatar-2-pop.png?v=2",
    color: "#F5A623",
  },
  {
    role: "Project managers",
    avatar: "/custom-software/avatars/cutouts/avatar-6-pop.png?v=3",
    color: "#7EE0B8",
  },
  {
    role: "QA engineers",
    avatar: "/custom-software/avatars/cutouts/avatar-4-pop.png?v=2",
    color: "#B8A4F5",
  },
  {
    role: "UX designers",
    avatar: "/custom-software/avatars/cutouts/avatar-3-pop.png?v=2",
    color: "#7EC8E3",
  },
  {
    role: "Data scientists",
    avatar: "/custom-software/avatars/cutouts/avatar-5-pop.png?v=2",
    color: "#F4A89A",
  },
] as const;

const perks = [
  "Hundreds of senior developers at your disposal.",
  "Timezone-aligned for seamless collaboration.",
  "Senior Software developers with 8+ years of experience.",
];

function CheckIcon() {
  return (
    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#05FF85] text-[#0C1013] sm:size-6">
      <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-3 sm:size-3.5">
        <path
          d="M3.5 8.2 6.6 11.2 12.5 4.8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function PersonSlot({
  role,
  avatar,
  color,
}: {
  role: string;
  avatar: string;
  color: string;
}) {
  const portraitClassName =
    "pointer-events-none absolute bottom-0 left-1/2 h-[158%] w-[122%] max-w-none -translate-x-1/2 object-cover object-top drop-shadow-[0_10px_18px_rgba(12,16,19,0.2)]";

  return (
    <li className="flex flex-col items-center text-center">
      <div className="relative mx-auto w-full max-w-[150px] pt-[30%] sm:max-w-[200px] md:max-w-[220px]">
        <div
          className="relative aspect-square w-full rounded-[8px] shadow-[0_12px_28px_-18px_rgba(12,16,19,0.35)]"
          style={{ backgroundColor: color }}
        >
          <div className="absolute inset-0 z-10 overflow-hidden rounded-[8px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={avatar} alt="" className={portraitClassName} />
          </div>
          <div className="pointer-events-none absolute inset-0 z-20 overflow-visible">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatar}
              alt=""
              aria-hidden
              className={portraitClassName}
              style={{ clipPath: "inset(-60% 0 58% 0)" }}
            />
          </div>
        </div>
      </div>

      <p className="mt-3 text-[13px] font-semibold tracking-[-0.01em] text-[#0C1013] sm:mt-4 sm:text-[16px]">
        {role}
      </p>
    </li>
  );
}

export function HireGetDevs() {
  return (
    <section
      id="our-team"
      className="relative z-10 overflow-x-clip bg-[#E9EEF3] px-4 pt-12 pb-12 sm:px-8 sm:pt-20 sm:pb-24"
    >
      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="mx-auto max-w-3xl text-center font-heading text-[24px] leading-[1.1] font-black tracking-[-0.04em] text-[#0C1013] sm:text-[44px]">
            Get our devs on your team within 2 weeks
            <span className="text-[#F5A623]">.</span>
          </h2>
        </ScrollReveal>

        <ScrollRevealStagger
          className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-5 sm:gap-x-4 sm:gap-y-12 lg:gap-x-8"
          stagger={0.1}
        >
          {people.map((person) => (
            <ScrollRevealItem key={person.role} y={40} scale={0.95}>
              <PersonSlot {...person} />
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>

        <ScrollRevealStagger
          className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-3 sm:gap-8"
          stagger={0.1}
        >
          {perks.map((perk) => (
            <ScrollRevealItem key={perk}>
              <div className="flex items-start gap-3 text-left sm:justify-start">
                <CheckIcon />
                <p className="max-w-[280px] text-[14px] leading-[1.45] font-medium text-[#0C1013] sm:text-[15px]">
                  {perk}
                </p>
              </div>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>

        <ScrollReveal delay={0.1} className="mt-9 flex justify-center sm:mt-11">
          <OpenHireConnectButton className="inline-flex h-12 w-full max-w-sm cursor-pointer items-center justify-center gap-2.5 rounded-[12px] bg-[#0C1013] px-6 text-[15px] font-semibold text-white transition hover:bg-[#05FF85] hover:text-[#0C1013] sm:h-[52px] sm:w-auto sm:max-w-none sm:px-7 sm:text-[16px]">
            Get Talent Now
            <svg viewBox="0 0 20 20" fill="none" aria-hidden className="size-4">
              <path
                d="M4 10h12M11.5 5.5 16 10l-4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </OpenHireConnectButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
