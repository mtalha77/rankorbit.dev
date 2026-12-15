import { FAQ_BADGE, FAQ_HEADING } from "@/components/FAQs/faq-data";
import { customSoftwareColors } from "@/lib/design";

/** Centered FAQ badge + heading (Figma Rank-Dev). */
export function FAQHeader() {
  return (
    <div className="mx-auto flex max-w-[40rem] flex-col items-center text-center sm:max-w-[48rem]">
      <p className="inline-flex h-8 items-center gap-2 rounded-full border border-[#0C1013]/80 bg-transparent px-5 font-sans text-sm font-medium uppercase leading-none tracking-[-0.01em] text-[#0C1013] dark:border-white/40 dark:text-white sm:h-9 sm:px-6 sm:text-base">
        <span
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: customSoftwareColors.accent }}
          aria-hidden
        />
        {FAQ_BADGE}
      </p>

      <h2
        id="faqs-heading"
        className="mt-7 max-w-[22rem] font-sans text-[2rem] font-bold leading-[1.15] tracking-[0.02em] text-[#0C1013] dark:text-white sm:mt-8 sm:max-w-[28rem] sm:text-[2.75rem] md:text-[3.25rem] lg:text-[3.5rem]"
      >
        {FAQ_HEADING}
      </h2>
    </div>
  );
}
