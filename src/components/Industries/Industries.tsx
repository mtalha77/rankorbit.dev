"use client";

import { useRef } from "react";
import { IndustriesHeader } from "@/components/Industries/IndustriesHeader";
import { IndustryStickySlide } from "@/components/Industries/IndustryStickySlide";
import { INDUSTRY_ROWS } from "@/components/Industries/industries-content";
import { useIndustryOnePerScroll } from "@/components/Industries/useIndustryOnePerScroll";
import { sectionPaddingX } from "@/lib/design";

/**
 * Homepage Industry we served — sticky full-page slides.
 * One scroll gesture advances exactly one industry while Lenis owns the stack.
 */
export function Industries() {
  const regionRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);

  useIndustryOnePerScroll({
    regionRef,
    slideRefs,
    count: INDUSTRY_ROWS.length,
  });

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="w-full max-w-[100vw] bg-[#F7F6F2] pt-8 dark:bg-[#0a0a0a] sm:pt-10 md:pt-12 lg:pt-16"
    >
      <div
        className={`mx-auto w-full max-w-[100rem] pb-8 sm:pb-10 md:pb-12 ${sectionPaddingX.portfolio}`}
      >
        <IndustriesHeader />
      </div>

      <div
        ref={regionRef}
        className="relative"
        role="region"
        aria-label="Industries"
      >
        {INDUSTRY_ROWS.map((industry, index) => (
          <IndustryStickySlide
            key={industry.id}
            ref={(el) => {
              slideRefs.current[index] = el;
            }}
            industry={industry}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
