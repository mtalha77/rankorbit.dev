"use client";

import Link from "next/link";
import { useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { FAQItem } from "@/components/FAQs/FAQItem";
import type { FaqItem } from "@/components/FAQs/faq-data";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { SCOPE_PAGE } from "@/components/ScopePage/content";
import { ScopeHero } from "@/components/ScopePage/ScopeHero";
import { ScopeConfigurator } from "@/components/ScopeConfigurator/ScopeConfigurator";
import { sectionPaddingX } from "@/lib/design";

/** Full /scope page — portfolio chrome aligned with Dedicated / Blog pages. */
export function ScopePage() {
  const faqs = SCOPE_PAGE.faqs as readonly FaqItem[];
  const initialOpen = faqs.find((item) => item.defaultOpen)?.id ?? null;
  const [openId, setOpenId] = useState<string | null>(initialOpen);

  return (
    <>
      <ScopeHero />

      <ScopeConfigurator />

      <section
        aria-labelledby="scope-cta-heading"
        className="w-full max-w-[100vw] bg-[#F7F6F2] py-16 dark:bg-black sm:py-20 md:py-24"
      >
        <div className={`mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}>
          <div className="relative mx-auto overflow-hidden rounded-[1.35rem] border border-zinc-200 bg-[#F7F6F2] px-5 py-10 shadow-[0_16px_40px_-24px_rgba(12,16,19,0.28)] sm:px-10 sm:py-14 md:px-14 dark:border-white/10 dark:bg-[#141414]">
            <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
              <DedicatedSectionHeading
                title={
                  <>
                    <span className="block sm:whitespace-nowrap">
                      Ready to turn this
                    </span>
                    <span className="block whitespace-nowrap text-[#B0AEA8] dark:text-zinc-500">
                      into a proposal?
                    </span>
                  </>
                }
                description="Share your selections on a call. We'll follow up with a team structure, a timeline, and next steps."
                align="center"
                titleId="scope-cta-heading"
              />
              <div className="mt-8 flex w-full flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:justify-center sm:gap-4">
                <Link
                  href="/book"
                  className="cssbuttons-io inline-flex h-12 w-full max-w-[280px] items-center justify-center px-7 text-[16px] font-semibold sm:h-14 sm:w-auto sm:min-w-[160px] sm:text-[17px]"
                >
                  <span>Book a Call</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 w-full max-w-[280px] items-center justify-center rounded-full border border-zinc-300 bg-white px-7 text-[16px] font-medium text-[#22211F] transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#049B56]/45 dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:border-[#05FF85]/50 sm:h-14 sm:w-auto sm:min-w-[160px] sm:text-[17px]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-labelledby="scope-faqs-heading"
        className="w-full max-w-[100vw] bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
      >
        <div
          className={`mx-auto flex w-full max-w-[100rem] flex-col items-center gap-10 md:gap-12 ${sectionPaddingX.portfolio}`}
        >
          <DedicatedSectionHeading
            title="Scoping questions"
            align="center"
            titleId="scope-faqs-heading"
            stackedTitle
          />
          <ul className="mx-auto flex w-full max-w-[48rem] flex-col gap-3.5 sm:max-w-[52rem] sm:gap-4 md:max-w-[56rem]">
            {faqs.map((item) => (
              <li key={item.id}>
                <FAQItem
                  item={item}
                  open={openId === item.id}
                  onToggle={() =>
                    setOpenId((prev) => (prev === item.id ? null : item.id))
                  }
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
