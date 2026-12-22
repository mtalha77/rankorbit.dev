"use client";

import { LANDING_FAQ_TABS, RESCUE_FAQ_TABS, STARTING_PRICE_LINE } from "@/lib/landing-faqs";
import { ScrollReveal } from "@/components/custom-software/scroll-reveal";
import { useState } from "react";

const defaultTabs = LANDING_FAQ_TABS;

const rescueTabs = RESCUE_FAQ_TABS;


export function Faqs({
  variant = "default",
  startingPrice = false,
}: { variant?: "default" | "rescue"; startingPrice?: boolean } = {}) {
  const baseTabs = variant === "rescue" ? rescueTabs : defaultTabs;
  const tabs =
    startingPrice && variant === "default"
      ? baseTabs.map((panel) => ({
          ...panel,
          items: panel.items.map((item) =>
            item.q.startsWith("What does it cost to build custom software")
              ? { ...item, a: STARTING_PRICE_LINE + item.a }
              : item,
          ),
        }))
      : baseTabs;
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(0);
  const intro =
    variant === "rescue"
      ? "Straight answers on rescues, AI-built apps, ownership, and what working with Rank Orbit Dev looks like."
      : "Straight answers on pricing, timelines, ownership and what it’s actually like to work with Rank Orbit Dev.";

  return (
    <section id="faqs" className="relative z-10 px-4 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <h2 className="text-center font-heading text-[26px] leading-[1.28] font-black tracking-[-0.02em] [word-spacing:0.07em] text-[#0C1013] sm:text-[44px] sm:leading-[1.22]">
            FAQs
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <p className="mx-auto mt-4 max-w-md text-center text-[16px] leading-[1.55] text-[#555555]">
            {intro}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.12} className="mx-auto mt-8 rounded-full bg-[#E6E8EA] p-1.5">
          <div role="tablist" aria-label="FAQ topics" className="relative grid grid-cols-3">
            <span
              aria-hidden
              className="absolute top-0 left-0 h-full rounded-full bg-[#0C1013] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ width: "calc(100% / 3)", transform: `translateX(${tab * 100}%)` }}
            />
            {tabs.map((item, index) => {
              const selected = index === tab;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`faq-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => {
                    setTab(index);
                    setOpen(0);
                  }}
                  className={`relative z-10 flex min-h-11 cursor-pointer items-center justify-center rounded-full px-1.5 py-2.5 text-center text-[13px] leading-[1.15] font-semibold text-balance transition-colors duration-300 sm:px-4 sm:py-3 sm:text-[15px] sm:leading-normal ${
                    selected ? "text-white" : "text-[#3d3d3d] hover:text-[#0C1013]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.16}>
        {/* Every tab is in the page so search engines can read all answers; only the selected tab shows. */}
        {tabs.map((panel, panelIndex) => (
        <div
          key={panel.id}
          role="tabpanel"
          id={`faq-panel-${panel.id}`}
          aria-labelledby={`faq-tab-${panel.id}`}
          hidden={panelIndex !== tab}
          className="csd-faq-panel mt-4 overflow-hidden rounded-[24px] bg-white shadow-[0_18px_40px_-28px_rgba(12,16,19,0.35)]"
        >
          {panel.items.map((item, index) => {
            const expanded = panelIndex === tab && open === index;
            return (
              <div key={item.q} className="border-b border-[#0C1013]/8 last:border-b-0">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                >
                  <span className="text-[16px] font-semibold tracking-[-0.01em] text-[#0C1013] sm:text-[17px]">
                    {item.q}
                  </span>
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                      expanded
                        ? "bg-[#0C1013] text-white"
                        : "border border-[#0C1013]/15 text-[#0C1013]"
                    }`}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className={`size-3.5 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                        expanded ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    >
                      <path
                        d="M3.5 6.25 8 10.75l4.5-4.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
                <div
                  aria-hidden={!expanded}
                  inert={!expanded}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[15px] leading-[1.65] text-[#555555] sm:px-7">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
