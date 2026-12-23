"use client";

import Image from "next/image";
import { OpenConnectButton } from "@/components/custom-software/open-connect-button";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/custom-software/scroll-reveal";
import { Fragment } from "react";

const rows = [
  {
    label: "Your team",
    rank: "Senior PM, design, engineering, QA & DevOps",
    shop: "Developers you manage",
    house: "A team you recruit & manage",
  },
  {
    label: "Before coding",
    rank: "Clear scope + clickable prototype",
    shop: "Often straight to development",
    house: "Depends on the team you hire",
  },
  {
    label: "Your involvement",
    rank: "Around 1–2 hours a week",
    shop: "Ongoing project management",
    house: "Full-time team management",
  },
  {
    label: "Commitment",
    rank: "Month to month. Pause anytime.",
    shop: "Project contracts or fixed bids",
    house: "Salaries, benefits & employment costs",
  },
  {
    label: "Ownership",
    rank: "Your code & IP from day one",
    shop: "Often transferred at the end",
    house: "Yours",
  },
  {
    label: "After launch",
    rank: "The same team keeps improving it",
    shop: "Usually handed over",
    house: "Depends on team retention",
  },
];

function Check() {
  return (
    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#05FF85] text-[10px] font-bold text-[#0C1013]">
      ✓
    </span>
  );
}

function Dash() {
  return <span className="mt-0.5 shrink-0 text-[#555555]">–</span>;
}

export function WhyRankOrbit({ className }: { className?: string } = {}) {
  return (
    <section
      id="why-rankorbit"
      className={`relative z-10 px-4 py-14 sm:px-8 sm:py-16 ${className ?? ""}`}
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="flex items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-[#0C1013] uppercase">
            <span className="size-1.5 rounded-full bg-[#05FF85]" />
            Why Rank Orbit Dev
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <h2 className="mx-auto mt-3 max-w-5xl text-center font-heading text-[24px] leading-[1.28] font-black tracking-[-0.02em] [word-spacing:0.07em] text-[#0C1013] sm:text-[44px] sm:leading-[1.22]">
            The smarter way to build custom software.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.14}>
          <p className="mx-auto mt-4 max-w-xl text-center text-[15px] leading-[1.55] text-[#555555] sm:mt-5 sm:text-[16px]">
            Get a complete engineering crew to plan, design, and ship your
            product with zero bloat and 100% code ownership from day one.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} y={40} className="relative mx-auto mt-12 hidden max-w-6xl lg:block">
        <div className="grid lg:grid-cols-[132px_minmax(300px,1.25fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-6">
          <div className="col-start-2 row-start-1 row-span-8 rounded-[28px] bg-[#F4FBF7] shadow-[0_22px_50px_-30px_rgba(12,16,19,0.55)] ring-1 ring-[#05FF85]/45" />

          <div className="relative z-10 col-start-2 row-start-1 flex items-end border-b border-[#0C1013]/10 px-6 pt-7 pb-4">
            <div>
              <Image
                src="/custom-software/logo-mark.png"
                alt="rankorbit.dev"
                width={3580}
                height={420}
                className="h-7 w-auto"
              />
              <p className="mt-1.5 text-[13px] text-[#555555]">Managed senior squad</p>
            </div>
          </div>
          <div className="relative z-10 col-start-3 row-start-1 flex items-end border-b border-[#0C1013]/10 pt-7 pb-4">
            <div>
              <p className="font-heading text-[18px] font-bold tracking-[-0.03em] text-[#0C1013]">
                Typical dev shop
              </p>
              <p className="mt-1 text-[13px] text-[#555555]">Agency or contract team</p>
            </div>
          </div>
          <div className="relative z-10 col-start-4 row-start-1 flex items-end border-b border-[#0C1013]/10 pt-7 pb-4">
            <div>
              <p className="font-heading text-[18px] font-bold tracking-[-0.03em] text-[#0C1013]">
                Hiring in-house
              </p>
              <p className="mt-1 text-[13px] text-[#555555]">Build your own team</p>
            </div>
          </div>

          {rows.map((row, index) => {
            const line = index + 2;
            return (
              <Fragment key={row.label}>
                <div
                  className="relative z-10 flex items-center border-b border-[#0C1013]/10 text-[14px] font-medium text-[#555555]"
                  style={{ gridColumn: 1, gridRow: line }}
                >
                  {row.label}
                </div>
                <div
                  className="relative z-10 flex min-h-[60px] items-center gap-2.5 border-b border-[#0C1013]/10 px-6 py-3 text-[14.5px] leading-snug font-semibold text-[#0C1013]"
                  style={{ gridColumn: 2, gridRow: line }}
                >
                  <Check />
                  <span>{row.rank}</span>
                </div>
                <div
                  className="relative z-10 flex min-h-[60px] items-center gap-2.5 border-b border-[#0C1013]/10 py-3 text-[14.5px] leading-snug text-[#555555]"
                  style={{ gridColumn: 3, gridRow: line }}
                >
                  <Dash />
                  <span>{row.shop}</span>
                </div>
                <div
                  className="relative z-10 flex min-h-[60px] items-center gap-2.5 border-b border-[#0C1013]/10 py-3 text-[14.5px] leading-snug text-[#555555]"
                  style={{ gridColumn: 4, gridRow: line }}
                >
                  <Dash />
                  <span>{row.house}</span>
                </div>
              </Fragment>
            );
          })}
          <div className="col-start-2 row-start-8 h-4" />
        </div>
        </ScrollReveal>

        <ScrollRevealStagger className="mt-8 grid gap-4 lg:hidden" stagger={0.12}>
          <ScrollRevealItem>
            <article className="rounded-[28px] bg-[#F4FBF7] px-5 py-5 shadow-[0_22px_50px_-30px_rgba(12,16,19,0.55)] ring-1 ring-[#05FF85]/45">
              <Image
                src="/custom-software/logo-mark.png"
                alt="rankorbit.dev"
                width={3580}
                height={420}
                className="h-6 w-auto"
              />
              <p className="mt-1 text-[13px] text-[#555555]">Managed senior squad</p>
              <ul className="mt-4 flex flex-col">
                {rows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-start gap-2 border-t border-[#0C1013]/8 py-3 text-[14px] leading-snug font-medium text-[#0C1013]"
                  >
                    <Check />
                    <span>
                      <span className="block text-[12px] font-medium text-[#555555]">{row.label}</span>
                      {row.rank}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </ScrollRevealItem>
          {[
            { title: "Typical dev shop", detail: "Agency or contract team", key: "shop" as const },
            { title: "Hiring in-house", detail: "Build your own team", key: "house" as const },
          ].map((column) => (
            <ScrollRevealItem key={column.title}>
              <article className="rounded-[28px] bg-white px-5 py-5 shadow-[0px_0px_15px_rgba(0,0,0,0.06)]">
                <p className="font-heading text-[18px] font-bold text-[#0C1013]">{column.title}</p>
                <p className="mt-1 text-[13px] text-[#555555]">{column.detail}</p>
                <ul className="mt-3">
                  {rows.map((row) => (
                    <li
                      key={row.label}
                      className="flex items-start gap-2 border-t border-[#0C1013]/8 py-3 text-[14px] leading-snug text-[#555555]"
                    >
                      <Dash />
                      <span>
                        <span className="block text-[12px]">{row.label}</span>
                        {row[column.key]}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>

        <ScrollReveal delay={0.1} className="mt-8 flex justify-center px-1">
          <OpenConnectButton className="inline-flex h-12 w-full max-w-md cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0C1013] px-5 text-[14px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013] sm:w-auto sm:max-w-none sm:px-6 sm:text-[15px]">
            <span className="text-center">See what a squad would look like for you</span>
            <svg viewBox="0 0 20 20" className="size-4 shrink-0" aria-hidden>
              <path
                d="M4 10h12M11.5 5.5 16 10l-4.5 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </OpenConnectButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
