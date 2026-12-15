"use client";

import { useScopeForm } from "@/components/custom-software/scope-form";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/custom-software/scroll-reveal";

const services = [
  {
    label: "Internal systems",
    title: "Custom CRM & Internal Tools",
    copy: "Replace messy spreadsheets, and disconnected tools with one private system built around your workflow.",
  },
  {
    label: "New products",
    title: "MVPs & New Products",
    copy: "Turn your validated idea into a live, revenue generating product without the headache of hiring developers in-house.",
  },
  {
    label: "SaaS",
    title: "SaaS Platforms",
    copy: "Multi users platforms ready for paying customers with secure, automated billing, and rock-solid architecture.",
  },
  {
    label: "Portals",
    title: "Client Portals & Dashboards",
    copy: "Give your clients a self-serve portal to view status, submit requests, and perform actions without back-and-forth emails.",
  },
  {
    label: "Automation",
    title: "Workflow Automation",
    copy: "Automate approvals, hand-offs, and repetitive data entry so your team stops wasting billable hours moving information between systems.",
  },
  {
    label: "AI Integration",
    title: "AI Agents & Workflows",
    copy: "Integrate practical AI directly into your business processes to draft, summarize, flag errors, and trigger tasks automatically while you stay in control.",
  },
  {
    label: "Rescue & Scale",
    title: "Code Rescue & Modernization",
    copy: "Re-engineer software you’ve outgrown, scale past no-code limits, or finish builds that previous contractors left incomplete.",
  },
] as const;

export function ServiceCards() {
  const openForm = useScopeForm();

  return (
    <section id="what-we-build" className="relative z-10 bg-[#F5F7F6] px-4 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="flex items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-[#0C1013] uppercase">
            <span className="size-1.5 rounded-full bg-[#05FF85]" />
            Services
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <h2 className="mx-auto mt-3 max-w-4xl text-center font-heading text-[26px] leading-[1.28] font-black tracking-[-0.02em] [word-spacing:0.07em] text-[#0C1013] sm:text-[44px] sm:leading-[1.22]">
            Build the software your
            <br className="hidden sm:block" /> business needs next.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.14}>
          <p className="mx-auto mt-5 max-w-2xl text-center text-[16px] leading-[1.55] text-[#555555] sm:text-[17px]">
            From automating manual workflows to launching a new product, we plan,
            design, and engineer custom platforms.
          </p>
        </ScrollReveal>

        <ScrollRevealStagger
          className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] bg-[#0C1013]/8 shadow-[0_10px_32px_rgba(12,16,19,0.08)] ring-1 ring-[#0C1013]/6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.06}
        >
          {services.map((service) => (
            <ScrollRevealItem key={service.title} y={24}>
              <button
                type="button"
                onClick={() => openForm()}
                className="flex min-h-[240px] w-full cursor-pointer flex-col bg-white p-7 text-left transition hover:bg-[#F5F7F6] sm:min-h-[280px] sm:p-8"
              >
                <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.14em] text-[#555555] uppercase sm:text-[14px]">
                  <span className="size-1.5 shrink-0 rounded-full bg-[#05FF85]" />
                  {service.label}
                </p>
                <h3 className="font-heading mt-4 min-h-[52px] text-[20px] leading-[1.2] font-bold tracking-[-0.03em] text-[#0C1013] sm:text-[22px]">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.55] text-[#555555]">{service.copy}</p>
              </button>
            </ScrollRevealItem>
          ))}

          <ScrollRevealItem y={24}>
            <button
              type="button"
              onClick={() => openForm()}
              className="flex min-h-[240px] w-full cursor-pointer flex-col justify-between bg-[#0C1013] p-7 text-left transition hover:bg-[#161b1f] sm:min-h-[280px] sm:p-8"
            >
              <div>
                <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.14em] text-[#05FF85] uppercase sm:text-[14px]">
                  <span className="size-1.5 shrink-0 rounded-full bg-[#05FF85]" />
                  Have something unique?
                </p>
                <h3 className="font-heading mt-4 text-[22px] leading-[1.15] font-bold tracking-[-0.03em] text-white sm:text-[26px]">
                  Tell us what you need to build.
                </h3>
              </div>
              <span className="mt-8 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-white px-5 text-[14px] font-medium text-[#0C1013]">
                Talk to us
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
              </span>
            </button>
          </ScrollRevealItem>
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
