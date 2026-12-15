"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/components/FAQs/faq-data";
import { FAQHeader } from "@/components/FAQs/FAQHeader";
import { FAQItem } from "@/components/FAQs/FAQItem";
import { sectionPaddingX } from "@/lib/design";

const INITIAL_OPEN =
  FAQ_ITEMS.find((item) => item.defaultOpen)?.id ?? null;

/**
 * Homepage FAQs — click to expand; answer pops open with motion.
 */
export function FAQs() {
  const [openId, setOpenId] = useState<string | null>(INITIAL_OPEN);

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="w-full max-w-[100vw] bg-[#F7F6F2] pt-8 pb-16 dark:bg-[#0a0a0a] sm:pt-10 sm:pb-20 md:pt-12 md:pb-24 lg:pt-14 lg:pb-[7rem]"
    >
      <div
        className={`mx-auto flex w-full max-w-[100rem] flex-col items-center gap-10 sm:gap-12 md:gap-14 lg:gap-16 ${sectionPaddingX.portfolio}`}
      >
        <FAQHeader />

        <ul className="mx-auto flex w-full max-w-[48rem] flex-col gap-3.5 sm:max-w-[52rem] sm:gap-4 md:max-w-[56rem] md:gap-5">
          {FAQ_ITEMS.map((item) => (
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
