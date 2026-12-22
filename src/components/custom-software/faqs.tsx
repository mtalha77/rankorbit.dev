"use client";

import { ScrollReveal } from "@/components/custom-software/scroll-reveal";
import { useState } from "react";

const defaultTabs = [
  {
    id: "before",
    label: "Before you start",
    items: [
      {
        q: "What does it cost to build custom software with Rank Orbit Dev?",
        a: "Discovery is a fixed price, so you know what the plan, prototype, and scope cost before you commit to the build. The build then runs month to month with a senior squad. We share exact numbers on the first call, once we understand what you are building.",
      },
      {
        q: "Do I need to commit long-term?",
        a: "No. After discovery, the build is month to month. You can pause anytime.",
      },
      {
        q: "How quickly can we get started?",
        a: "Book a call and we can scope the project this week. Discovery comes first, then a clickable prototype, then the build.",
      },
      {
        q: "Do I need to know exactly what I want built?",
        a: "No. Bring the problem, the process, or the product idea. We map the users and workflows and shape the right first version with you.",
      },
      {
        q: "Can’t AI build software faster and cheaper now?",
        a: "AI is part of how the squad works. It does not replace the product decisions, design, QA, or the people accountable for what ships. You still get software you can run, own, and change.",
      },
    ],
  },
  {
    id: "together",
    label: "Working together",
    items: [
      {
        q: "Who will actually work on my project?",
        a: "A managed senior squad: product, design, engineering, QA, and DevOps. One team, not a rotating bench you have to manage.",
      },
      {
        q: "How much of my time will this take each week?",
        a: "Around 1–2 hours a week. That time goes to decisions, reviews, and feedback.",
      },
      {
        q: "What happens before development starts?",
        a: "We lock a clear scope and a clickable prototype. You see the product working and approve it before production code starts.",
      },
      {
        q: "How involved am I during the build?",
        a: "You review working software in stages. The squad handles the day-to-day product, design, and engineering.",
      },
      {
        q: "Can the scope change once we start?",
        a: "Yes. Because the build is month to month, priorities can change without rewriting a fixed-bid contract.",
      },
      {
        q: "What happens after we launch?",
        a: "The same team can keep improving it. The product is already in your cloud and your repositories.",
      },
    ],
  },
  {
    id: "ownership",
    label: "Ownership & security",
    items: [
      {
        q: "Who owns the code and intellectual property?",
        a: "You do, from day one. The code and the IP are yours.",
      },
      {
        q: "Where is the code stored?",
        a: "In your repositories. The product runs in your cloud.",
      },
      {
        q: "Can another team work on the software later?",
        a: "Yes. You hold the code and the repos, so another team can continue the work.",
      },
      {
        q: "How do you handle security and access?",
        a: "We work inside your accounts, repos, and cloud. Access stays limited to the people on your squad, and your team keeps ownership of those accounts.",
      },
      {
        q: "Can you work with our existing systems and infrastructure?",
        a: "Yes. We design around the tools, data, and systems you already use.",
      },
      {
        q: "What happens if we decide to stop working together?",
        a: "You can pause or stop. The code, IP, and environments stay with you.",
      },
    ],
  },
];

const rescueTabs = [
  {
    id: "before",
    label: "Before you start",
    items: [
      {
        q: "Can you rescue Cursor, Lovable, Bolt, or other AI-built apps?",
        a: "Yes. Bring the repo, the deploy, or even just the demo that breaks. We triage what you have and tell you what is salvageable versus what should be rewritten.",
      },
      {
        q: "Do you rewrite everything or repair what exists?",
        a: "We salvage what works and rewrite only what blocks production. The goal is shippable software, not a vanity rebuild.",
      },
      {
        q: "What does a rescue assessment cost and how long does it take?",
        a: "The first call is free and about 30 minutes. If we move into a formal audit, we price that as a fixed engagement so you know the cost before a larger rescue build.",
      },
      {
        q: "How quickly can a rescue start?",
        a: "Often within a week of the assessment, once we have access to the repo and environments.",
      },
    ],
  },
  {
    id: "together",
    label: "Working together",
    items: [
      {
        q: "How much of my time will this take each week?",
        a: "Around 1–2 hours a week for decisions, access, and reviews. The squad handles the day-to-day engineering.",
      },
      {
        q: "Do I need the original AI chat history or prompts?",
        a: "Helpful but not required. The live codebase, deploy setup, and failure modes matter more than the prompts that generated them.",
      },
      {
        q: "Can you work inside our existing repo and cloud?",
        a: "Yes. We work in your repositories and cloud accounts whenever possible so ownership never leaves your org.",
      },
      {
        q: "What if we only want triage and then pause?",
        a: "That’s fine. After triage or audit you can pause. You keep the findings, and any code already delivered stays yours.",
      },
    ],
  },
  {
    id: "ownership",
    label: "Ownership & security",
    items: [
      {
        q: "Who owns the fixed code?",
        a: "You do, from day one. Rescued and new code lands in your repos with clear IP ownership.",
      },
      {
        q: "What if security is the main risk?",
        a: "We prioritize auth, secrets, access control, and data paths first. Stabilizing insecure software before shipping new features is part of the rescue.",
      },
      {
        q: "Can another team continue after the rescue?",
        a: "Yes. You hold the code and environments, so another team can pick up from a cleaner baseline.",
      },
      {
        q: "What happens if we stop working together?",
        a: "You can pause or stop. The code, IP, and cloud accounts stay with you.",
      },
    ],
  },
];

/** The starting price is shown on the industries page only. */
const STARTING_PRICE_LINE = "Projects typically start at $5,000. ";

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
