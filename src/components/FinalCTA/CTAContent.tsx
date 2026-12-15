import { FINAL_CTA_HEADING } from "@/components/FinalCTA/final-cta-content";

/**
 * Final CTA headline — centered, Figma Rank-Dev hierarchy.
 */
export function CTAContent() {
  return (
    <h2
      id="final-cta-heading"
      className="mx-auto max-w-[18rem] text-center font-sans text-[1.75rem] font-bold leading-[1.15] tracking-[0.02em] text-white sm:max-w-[28rem] sm:text-[2.25rem] sm:leading-[1.12] md:max-w-[36rem] md:text-[2.75rem] lg:max-w-[42rem] lg:text-[3.25rem] lg:leading-[1.1] xl:text-[3.5rem]"
    >
      {FINAL_CTA_HEADING}
    </h2>
  );
}
