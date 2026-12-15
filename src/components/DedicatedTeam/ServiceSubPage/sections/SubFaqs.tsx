"use client";

import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import { useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { FAQItem } from "@/components/FAQs/FAQItem";
import { sectionPaddingX } from "@/lib/design";

export function SubFaqs() {
  const { slug, faqs: data } = useServiceSectionData();
  const MVP_FAQS = data.items;
  const [openId, setOpenId] = useState<string | null>(
    MVP_FAQS.find((item) => item.defaultOpen)?.id ?? null,
  );

  return (
    <section
      id="faqs"
      aria-labelledby={`${slug}-faqs-heading`}
      className="w-full max-w-[100vw] bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
    >
      <div
        className={`mx-auto flex w-full max-w-[100rem] flex-col items-center gap-10 md:gap-12 ${sectionPaddingX.portfolio}`}
      >
        <DedicatedSectionHeading
          badge={data.badge}
          title={data.title}
          align="center"
          titleId={`${slug}-faqs-heading`}
          stackedTitle
        />

        <ul className="mx-auto flex w-full max-w-[48rem] flex-col gap-3.5 sm:max-w-[52rem] sm:gap-4 md:max-w-[56rem]">
          {MVP_FAQS.map((item) => (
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
