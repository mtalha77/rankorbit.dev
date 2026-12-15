"use client";

import { useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { DEDICATED_FAQS } from "@/components/DedicatedTeam/content";
import { FAQItem } from "@/components/FAQs/FAQItem";
import { sectionPaddingX } from "@/lib/design";

const INITIAL_OPEN =
  DEDICATED_FAQS.find((item) => item.defaultOpen)?.id ?? null;

export function DedicatedFaqs() {
  const [openId, setOpenId] = useState<string | null>(INITIAL_OPEN);

  return (
    <section
      id="faqs"
      aria-labelledby="dedicated-faqs-heading"
      className="w-full max-w-[100vw] bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
    >
      <div
        className={`mx-auto flex w-full max-w-[100rem] flex-col items-center gap-10 md:gap-12 ${sectionPaddingX.portfolio}`}
      >
        <DedicatedSectionHeading
          badge="FAQs"
          title="Frequently asked questions"
          align="center"
          titleId="dedicated-faqs-heading"
          stackedTitle
        />

        <ul className="mx-auto flex w-full max-w-[48rem] flex-col gap-3.5 sm:max-w-[52rem] sm:gap-4 md:max-w-[56rem]">
          {DEDICATED_FAQS.map((item) => (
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
  );
}
