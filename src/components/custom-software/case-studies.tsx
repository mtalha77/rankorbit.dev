"use client";

import Image from "next/image";
import { OpenConnectButton } from "@/components/custom-software/open-connect-button";
import { ScrollReveal } from "@/components/custom-software/scroll-reveal";
import { useEffect, useRef, useState } from "react";

const cases = [
  {
    name: "Teledental",
    person: "Dr. Ed",
    avatar: "/custom-software/avatars/avatar-2.jpg",
    logo: "/client-logos/teledental.webp",
    initials: "TD",
    logoBg: "bg-[#0C1013]",
    meta: "Healthcare",
    tags: ["Healthcare", "Telehealth", "Video"],
    headline: "A complete telehealth build for modern dental care.",
    description:
      "Complete telehealth build with booking, payments, dashboards, and video. Our flagship healthcare case.",
    quote:
      "We needed booking, payments, dashboards, and video in one product. RankOrbit delivered the full telehealth system we run on.",
  },
  {
    name: "Caro Health",
    person: "Kevin",
    avatar: "/custom-software/avatars/avatar-4.jpg",
    logo: null,
    wordmark: { primary: "CARO", secondary: "HEALTH", style: "caro" as const },
    initials: "CH",
    logoBg: "bg-white",
    meta: "Healthcare",
    tags: ["Healthcare", "Referrals", "Analytics"],
    headline: "Telehealth with referrals, analytics, and payments.",
    description:
      "Telehealth with referrals, analytics, and payment integrations. Shows range beyond basic telehealth.",
    quote:
      "It went beyond basic telehealth. Referrals, analytics, and payments all sit in one product our team can actually use.",
  },
  {
    name: "Araya",
    person: "Femi Adeyemo",
    avatar: "/custom-software/avatars/avatar-6.jpg",
    logo: "/client-logos/araya.png",
    initials: "AR",
    logoBg: "bg-white",
    meta: "Healthcare",
    tags: ["Healthcare", "Enterprise", "Multi-tenant"],
    headline: "Enterprise multi-tenant healthcare with insurance verification.",
    description:
      "Enterprise, multi-tenant, with insurance verification. Signals we can handle large, complex systems.",
    quote:
      "Multi-tenant complexity and insurance verification are hard. RankOrbit built a system that scales with us.",
  },
  {
    name: "MedDox AI",
    person: "Hussein",
    avatar: "/custom-software/avatars/avatar-2.jpg",
    logo: "/client-logos/meddox.png",
    initials: "MD",
    logoBg: "bg-[#0C1013]",
    meta: "Healthcare · AI",
    tags: ["Healthcare", "AI", "Compliance"],
    headline: "AI regulatory compliance for healthcare teams.",
    description:
      "AI regulatory compliance platform. Combines healthcare, AI, and compliance in one case.",
    quote:
      "Healthcare, AI, and compliance in one platform. That combination is exactly what we needed shipped.",
  },
  {
    name: "Mavericks",
    person: "Sam Dillon",
    avatar: "/custom-software/avatars/avatar-4.jpg",
    logo: "/client-logos/maverick-motors.png",
    initials: "MV",
    logoBg: "bg-[#0C1013]",
    meta: "Marketplace · AI",
    tags: ["Marketplace", "AI", "Automotive"],
    headline: "An auto marketplace plus AI SaaS for dealerships.",
    description:
      "Auto marketplace plus AI SaaS for dealerships. Shows marketplace and SaaS in one product.",
    quote:
      "We got a marketplace dealers can sell through and an AI layer that helps them work deals. One product, one team.",
  },
  {
    name: "WebookGuides",
    person: "Sean Moriarty",
    avatar: "/custom-software/avatars/avatar-6.jpg",
    logo: "/custom-software/WeBookGuides-horizontal-white-stacked-Logo__1_-removebg-preview__1_-removebg-preview.png",
    initials: "WG",
    logoBg: "bg-[#1B3A4B]",
    meta: "Marketplace",
    tags: ["Marketplace", "Bookings", "Payments"],
    headline: "A classic two-sided marketplace for guides and travelers.",
    description:
      "Classic two-sided marketplace with bookings, profiles, and payments. Relatable for founders with “Airbnb for X” ideas.",
    quote:
      "Bookings, profiles, and payments finally live in one marketplace. Exactly the two-sided product we set out to build.",
  },
  {
    name: "Task",
    person: "Hussein",
    avatar: "/custom-software/avatars/avatar-2.jpg",
    logo: "/task-logo.webp",
    initials: "TK",
    logoBg: "bg-[#0C1013]",
    meta: "Marketplace · AI",
    tags: ["Marketplace", "AI", "Taskers"],
    headline: "An AI-powered marketplace for brands and taskers.",
    description:
      "AI-powered marketplace connecting brands and taskers. Current and investor-friendly.",
    quote:
      "Connecting brands and taskers with AI in the middle made the marketplace feel current and ready to grow.",
  },
  {
    name: "Lazi Labs",
    person: "Yanni",
    avatar: "/custom-software/avatars/avatar-4.jpg",
    logo: null,
    wordmark: { primary: "Lazi", secondary: "Labs", style: "lazi" as const },
    initials: "LL",
    logoBg: "bg-white",
    meta: "Field service",
    tags: ["Field service", "CRM", "Automation"],
    headline: "Field service CRM with ServiceTitan and automation.",
    description:
      "ServiceTitan integration, CRM, and automation. Our strongest proof for the trades niche.",
    quote:
      "ServiceTitan, CRM, and automation in one system. RankOrbit understood how field service teams actually work.",
  },
  {
    name: "True Blue O’s",
    person: "Aaron Smith",
    avatar: "/custom-software/avatars/avatar-6.jpg",
    logo: "/favicon.webp",
    initials: "TB",
    logoBg: "bg-[#0C1013]",
    meta: "Field service",
    tags: ["Field service", "Auto repair", "SaaS"],
    headline: "Vertical SaaS for auto repair shops and their customers.",
    description:
      "Live product for auto repair shops and their customers. Shows a full vertical SaaS.",
    quote:
      "Shops and customers finally share one live product. That vertical SaaS is running in the real world now.",
  },
  {
    name: "Quatta",
    person: "Anna Palomino",
    avatar: "/custom-software/avatars/avatar-1.jpg",
    logo: "/client-logos/quatta.png",
    initials: "QU",
    logoBg: "bg-[#0C1013]",
    meta: "Fintech · Mobile",
    tags: ["Fintech", "Mobile", "App Store"],
    headline: "A live App Store app with real-time financial data.",
    description:
      "Live on the App Store with real-time financial data. Proves mobile and fintech capability.",
    quote:
      "Shipping to the App Store with real-time financial data is a different bar. The numbers on screen are the ones our users act on.",
  },
] as const;

function revealItem(list: HTMLElement, item: HTMLElement) {
  const itemRect = item.getBoundingClientRect();
  const listRect = list.getBoundingClientRect();
  const horizontal = list.scrollWidth > list.clientWidth + 4;

  if (horizontal) {
    const pad = 16;
    if (itemRect.left < listRect.left + pad) {
      list.scrollLeft -= listRect.left + pad - itemRect.left;
    } else if (itemRect.right > listRect.right - pad) {
      list.scrollLeft += itemRect.right - (listRect.right - pad);
    }
    return;
  }

  if (itemRect.top < listRect.top) {
    list.scrollTop -= listRect.top - itemRect.top;
  } else if (itemRect.bottom > listRect.bottom) {
    list.scrollTop += itemRect.bottom - listRect.bottom;
  }
}

function CaseLogo({
  item,
}: {
  item: (typeof cases)[number];
}) {
  if ("wordmark" in item && item.wordmark) {
    if (item.wordmark.style === "lazi") {
      return (
        <span className="flex flex-col items-center justify-center leading-none">
          <span
            className="text-[11px] font-bold italic tracking-[-0.03em] text-[#0C1013] lg:text-[12px]"
            style={{ fontFamily: "var(--font-merriweather), Georgia, serif" }}
          >
            {item.wordmark.primary}
          </span>
          <span
            className="mt-0.5 text-[6px] font-semibold uppercase tracking-[0.18em] text-[#666666] lg:text-[7px]"
            style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace" }}
          >
            {item.wordmark.secondary}
          </span>
        </span>
      );
    }

    return (
      <span className="flex flex-col items-center justify-center leading-none">
        <span className="text-[9px] font-black tracking-[-0.02em] text-[#266069] lg:text-[10px]">
          {item.wordmark.primary}
        </span>
        <span className="mt-0.5 text-[6.5px] font-medium tracking-[0.04em] text-[#858E96] lg:text-[7.5px]">
          {item.wordmark.secondary}
        </span>
      </span>
    );
  }

  if (item.logo) {
    return (
      <Image
        src={item.logo}
        alt=""
        width={160}
        height={64}
        className="max-h-8 w-auto max-w-[2.75rem] object-contain lg:max-w-[3.75rem]"
      />
    );
  }

  return (
    <span className="font-heading text-[12px] font-black tracking-[-0.03em] text-[#0C1013]">
      {item.initials}
    </span>
  );
}

export function CaseStudies({ className }: { className?: string } = {}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const current = cases[active];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % cases.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [active, paused]);

  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    if (!list || !item) return;
    revealItem(list, item);
  }, [active]);

  return (
    <section
      id="case-studies"
      className={`relative z-10 px-4 py-14 sm:px-8 sm:py-16 ${className ?? ""}`}
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="flex items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-[#0C1013] uppercase">
            <span className="size-1.5 rounded-full bg-[#05FF85]" />
            Case studies
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <h2 className="mx-auto mt-3 max-w-3xl text-center font-heading text-[24px] leading-[1.28] font-black tracking-[-0.02em] [word-spacing:0.07em] text-[#0C1013] sm:text-[44px] sm:leading-[1.22]">
            See what we’ve built for
            <br className="hidden sm:block" />{" "}
            operators and founders.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.12} y={36} className="mt-8 flex flex-col gap-4 lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:items-stretch lg:gap-4">
          <div
            ref={listRef}
            data-lenis-prevent
            className="-mx-4 flex gap-2 overflow-x-auto overscroll-x-contain px-4 [scrollbar-width:none] [-ms-overflow-style:none] snap-x snap-mandatory lg:mx-0 lg:h-[412px] lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:overscroll-contain lg:rounded-[24px] lg:bg-[#F5F7F6] lg:p-2 lg:px-2 lg:ring-1 lg:ring-[#0C1013]/8 lg:snap-none [&::-webkit-scrollbar]:hidden"
            role="listbox"
            aria-label="Case studies"
          >
            {cases.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.name}
                  type="button"
                  role="option"
                  data-index={index}
                  aria-selected={selected}
                  onClick={() => {
                    setPaused(true);
                    setActive(index);
                  }}
                  className={`group relative flex shrink-0 snap-start cursor-pointer items-center gap-2.5 overflow-hidden rounded-2xl border bg-white px-3 py-2.5 text-left transition hover:bg-[#F5F7F6] lg:w-full lg:gap-3 lg:snap-align-none ${selected
                    ? "border-[#0C1013]"
                    : "border-[#0C1013]/10 shadow-[0_8px_24px_-18px_rgba(12,16,19,0.45)]"
                    }`}
                >
                  <span
                    className={`flex h-10 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg p-1 ring-1 ring-[#0C1013]/10 lg:w-16 ${item.logoBg}`}
                  >
                    <CaseLogo item={item} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[14px] font-semibold text-[#0C1013]">
                      {item.name}
                    </span>
                    <span className="hidden truncate text-[12px] text-[#555555] lg:block">{item.meta}</span>
                  </span>
                  <span className="ml-auto hidden shrink-0 items-center gap-1 text-[12px] font-semibold text-[#0C1013] lg:group-hover:flex">
                    Click
                    <svg viewBox="0 0 20 20" className="size-3.5" aria-hidden>
                      <path
                        d="M4.5 2.5 16 10.2l-6.2.9-2.1 5.9L4.5 2.5Z"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                </button>
              );
            })}
          </div>

          <article className="flex h-full flex-col rounded-[24px] bg-white px-5 py-6 shadow-[0_16px_40px_-24px_rgba(12,16,19,0.28)] ring-1 ring-[#0C1013]/10 sm:rounded-[28px] sm:px-8 sm:py-8 lg:min-h-[412px]">
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
              <p className="font-heading text-[20px] leading-none font-black tracking-[-0.03em] text-[#0C1013] sm:text-[22px]">
                {current.name}
              </p>
              <ul className="flex flex-wrap gap-2 sm:justify-end">
                {current.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-[#05FF85]/25 px-2.5 py-1 text-[12px] font-medium text-[#0C1013]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <h3 className="mt-5 max-w-xl font-heading text-[22px] leading-[1.2] font-black tracking-[-0.03em] text-[#0C1013] sm:mt-6 sm:text-[30px] sm:leading-[1.12]">
              {current.headline}
            </h3>
            <p className="mt-3 max-w-2xl text-[15px] leading-[1.55] text-[#555555] sm:mt-4">
              {current.description}
            </p>

            <div className="mt-6 border-t border-[#0C1013]/10 pt-5 lg:mt-auto lg:pt-6">
              <blockquote className="max-w-2xl text-[15px] leading-[1.5] text-[#0C1013] sm:text-[16px]">
                “{current.quote}”
              </blockquote>
              <div className="mt-4 flex items-center gap-3">
                <Image
                  src={current.avatar}
                  alt=""
                  width={80}
                  height={80}
                  className="size-10 shrink-0 rounded-full object-cover"
                />
                <span>
                  <span className="block text-[14px] font-semibold text-[#0C1013]">
                    {current.person}
                  </span>
                  <span className="block text-[13px] text-[#555555]">{current.name}</span>
                </span>
              </div>
            </div>
          </article>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-8 flex justify-center">
          <OpenConnectButton className="inline-flex h-12 w-full max-w-sm cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0C1013] px-5 text-[14px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013] sm:w-auto sm:max-w-none sm:px-6 sm:text-[15px]">
            Talk to us about your project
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
