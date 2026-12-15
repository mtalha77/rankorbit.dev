"use client";

import { OpenConnectButton } from "@/components/custom-software/open-connect-button";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/custom-software/scroll-reveal";
import type { ReactNode } from "react";

const services = [
  {
    title: "Stabilize & ship",
    copy: "Make the product deployable, monitored, and running in your cloud—not a fragile local demo.",
    tone: "bg-[#F3FBF6]",
    span: "lg:col-span-4",
    visual: "stabilize" as const,
  },
  {
    title: "Untangle the repo",
    copy: "Refactor AI spaghetti into clear boundaries, tests, and a codebase seniors will actually maintain.",
    tone: "bg-[#F5F7F6]",
    span: "lg:col-span-4",
    visual: "untangle" as const,
  },
  {
    title: "Secure the product",
    copy: "Fix auth, secrets, access control, and data paths before customers or diligence finds them.",
    tone: "bg-[#F8F4F1]",
    span: "lg:col-span-4",
    visual: "secure" as const,
  },
  {
    title: "Finish the product",
    copy: "Close the last 30%: payments, admin, real workflows, and the paths users actually take.",
    tone: "bg-[#F3F6F8]",
    span: "lg:col-span-6",
    visual: "finish" as const,
  },
  {
    title: "Take over & own",
    copy: "Code and IP live in your repositories from day one. Same squad can keep improving after launch.",
    tone: "bg-[#EEF6FF]",
    span: "lg:col-span-6",
    visual: "own" as const,
  },
] as const;

function CardShell({
  tone,
  children,
}: {
  tone: string;
  children: ReactNode;
}) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-[24px] p-4 shadow-[0_18px_40px_-28px_rgba(12,16,19,0.28)] ring-1 ring-[#0C1013]/6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-24px_rgba(12,16,19,0.35)] sm:p-5 ${tone}`}
    >
      {children}
    </article>
  );
}

function StabilizeVisual() {
  return (
    <div className="mt-4 flex flex-1 flex-col rounded-2xl bg-[#F5F7F6] p-3">
      <div className="flex items-center justify-between text-[11px] text-[#555555]">
        <span className="flex items-center gap-1.5 font-medium text-[#0C1013]">
          <span className="size-1.5 animate-pulse rounded-full bg-[#05FF85]" />
          Production
        </span>
        <span>us-east-1</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-white px-3 py-2.5">
          <p className="text-[11px] text-[#555555]">Uptime</p>
          <p className="mt-1 font-heading text-[22px] leading-none font-bold text-[#0C1013]">
            99.9%
          </p>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-[#E7FFF3] to-[#7DFFC0] px-3 py-2.5">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-[#049B56] uppercase">
            Status
          </p>
          <p className="mt-1.5 text-[13px] font-medium text-[#0C1013]">Live · healthy</p>
        </div>
      </div>
      <div className="mt-3 flex h-14 items-end gap-1">
        {[28, 42, 36, 58, 50, 72, 88, 76, 94].map((height, index) => (
          <span
            key={index}
            className="flex-1 rounded-[3px] bg-gradient-to-t from-[#049B56] to-[#C8FFE4]"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function UntangleVisual() {
  return (
    <div className="mt-4 flex flex-1 flex-col rounded-2xl bg-[#F5F7F6] p-3">
      <div className="flex items-center justify-between text-[11px] text-[#555555]">
        <span>Repository audit</span>
        <span>Old → new</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-white px-3 py-2.5">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-[#8A5A3B] uppercase">
            Spaghetti
          </p>
          <div className="mt-2 space-y-1.5">
            {["w-4/5", "w-3/5", "w-full", "w-2/3"].map((width) => (
              <span
                key={width}
                className={`block h-1.5 rounded-full bg-[#E3E5E8] ${width}`}
              />
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-[#E7FFF3] to-[#7DFFC0] px-3 py-2.5">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-[#049B56] uppercase">
            Clean
          </p>
          <div className="mt-2 space-y-1.5">
            {["Auth", "API", "UI", "Tests"].map((label) => (
              <span
                key={label}
                className="flex items-center justify-between text-[11px] font-medium text-[#0C1013]"
              >
                {label}
                <span className="size-1.5 rounded-full bg-[#049B56]" />
              </span>
            ))}
          </div>
        </div>
      </div>
      <ul className="mt-auto space-y-2 border-t border-[#0C1013]/8 pt-3">
        {[
          { old: "0 tests", next: "Coverage green" },
          { old: "Circular imports", next: "Clear modules" },
        ].map((item) => (
          <li key={item.old} className="flex items-center justify-between gap-3 text-[12px]">
            <span className="text-[#555555] line-through decoration-[#555555]/40">
              {item.old}
            </span>
            <span className="shrink-0 font-medium text-[#0C1013]">{item.next}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SecureVisual() {
  return (
    <div className="mt-4 flex flex-1 flex-col rounded-2xl bg-[#F5F7F6] p-3">
      <div className="flex items-center justify-between text-[11px] text-[#555555]">
        <span>Security pass</span>
        <span className="rounded-full bg-[#0C1013] px-2 py-0.5 text-[10px] font-semibold text-white">
          Locked
        </span>
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-white px-3 py-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0C1013] text-[#05FF85]">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
            <rect
              x="5"
              y="11"
              width="14"
              height="10"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M8 11V8a4 4 0 0 1 8 0v3"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <div>
          <p className="text-[13px] font-semibold text-[#0C1013]">Auth hardened</p>
          <p className="mt-0.5 text-[11px] text-[#555555]">Sessions · roles · secrets</p>
        </div>
      </div>
      <ul className="mt-3 space-y-2">
        {["Secrets out of client", "Role-based access", "Audit logging on"].map((item) => (
          <li key={item} className="flex items-center gap-2 text-[12px] text-[#0C1013]">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#05FF85] text-[10px] font-bold">
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FinishVisual() {
  const rows = [
    { label: "Payments", state: "Live", done: true },
    { label: "Admin panel", state: "In review", done: true },
    { label: "Edge-case flows", state: "Building", done: false },
  ];
  return (
    <div className="mt-4 flex flex-1 flex-col rounded-2xl bg-[#F5F7F6] p-3">
      <div className="flex items-center justify-between text-[11px] text-[#555555]">
        <span>Last 30%</span>
        <span className="font-medium text-[#0C1013]">72% complete</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
        <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#049B56] to-[#05FF85]" />
      </div>
      <ul className="mt-3 flex flex-1 flex-col gap-2">
        {rows.map((item) => (
          <li
            key={item.label}
            className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 ${
              item.done
                ? "bg-gradient-to-r from-[#E7FFF3] to-[#8CF5C0]"
                : "bg-white"
            }`}
          >
            <span className="text-[12px] font-medium text-[#0C1013]">{item.label}</span>
            <span className="text-[11px] text-[#555555]">{item.state}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function OwnVisual() {
  return (
    <div className="mt-4 flex flex-1 flex-col rounded-2xl bg-[#F5F7F6] p-3">
      <div className="flex items-center justify-between text-[11px] text-[#555555]">
        <span>Ownership</span>
        <span>Your org</span>
      </div>
      <div className="mt-3 rounded-xl bg-white px-3 py-3">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#0C1013] font-heading text-[13px] font-bold text-[#05FF85]">
            git
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold text-[#0C1013]">
              github.com/you/product
            </p>
            <p className="mt-0.5 text-[11px] text-[#555555]">Private · main protected</p>
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          { label: "Code & IP", value: "Yours" },
          { label: "Cloud", value: "Your accounts" },
        ].map((item) => (
          <div key={item.label} className="rounded-xl bg-white px-3 py-2.5">
            <p className="text-[11px] text-[#555555]">{item.label}</p>
            <p className="mt-1 text-[13px] font-semibold text-[#0C1013]">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-[#E7FFF3] to-[#8CF5C0] px-3 py-2.5">
        <span className="text-[12px] font-medium text-[#0C1013]">Same squad after launch</span>
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#0C1013] text-[11px] font-bold text-[#05FF85]">
          ✓
        </span>
      </div>
    </div>
  );
}

function ServiceVisual({ kind }: { kind: (typeof services)[number]["visual"] }) {
  if (kind === "stabilize") return <StabilizeVisual />;
  if (kind === "untangle") return <UntangleVisual />;
  if (kind === "secure") return <SecureVisual />;
  if (kind === "finish") return <FinishVisual />;
  return <OwnVisual />;
}

export function VibeRescueServices() {
  return (
    <section id="services" className="relative z-10 px-4 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="flex items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-[#0C1013] uppercase">
            <span className="size-1.5 rounded-full bg-[#05FF85]" />
            What we rescue
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <h2 className="mx-auto mt-3 max-w-4xl text-center font-heading text-[26px] leading-[1.28] font-black tracking-[-0.02em] [word-spacing:0.07em] text-[#0C1013] sm:text-[44px] sm:leading-[1.22]">
            From vibe chaos to software you can run.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.14}>
          <p className="mx-auto mt-5 max-w-2xl text-center text-[16px] leading-[1.55] text-[#555555] sm:text-[17px]">
            A senior product and engineering squad audits what you have, salvages
            what works, and ships what production actually requires.
          </p>
        </ScrollReveal>

        <ScrollRevealStagger
          className="mt-10 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-12"
          stagger={0.1}
          delay={0.05}
        >
          {services.map((item) => (
            <ScrollRevealItem
              key={item.title}
              className={`min-w-0 ${item.span}`}
              y={36}
              scale={0.96}
            >
              <CardShell tone={item.tone}>
                <div className="lg:min-h-[96px]">
                  <h3 className="font-heading text-[20px] leading-[1.15] font-bold tracking-[-0.03em] text-[#0C1013]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.5] text-[#555555]">{item.copy}</p>
                </div>
                <ServiceVisual kind={item.visual} />
              </CardShell>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>

        <ScrollReveal delay={0.1} className="mt-8 flex justify-center">
          <OpenConnectButton className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#0C1013] px-6 text-[15px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013]">
            Talk through what&apos;s broken
            <svg viewBox="0 0 20 20" className="size-4" aria-hidden>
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
