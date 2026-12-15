import {
  HOW_IT_WORKS_BADGE,
  HOW_IT_WORKS_DESCRIPTION,
  HOW_IT_WORKS_HEADING,
} from "@/components/HowItWorks/how-it-works-data";
import { customSoftwareColors } from "@/lib/design";

/** Centered badge + heading + body for How it works. */
export function SectionHeader() {
  return (
    <div className="mx-auto flex max-w-[54rem] flex-col items-center text-center lg:max-w-[70rem]">
      <p className="inline-flex h-8 items-center gap-2 rounded-full border border-zinc-300/90 bg-transparent px-5 font-sans text-sm font-medium leading-none tracking-[-0.01em] text-[#22211F] dark:border-white/25 dark:text-white sm:h-9 sm:px-6 sm:text-base">
        <span
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: customSoftwareColors.accent }}
          aria-hidden
        />
        {HOW_IT_WORKS_BADGE}
      </p>

      <h2
        id="how-it-works-heading"
        className="mt-3 max-w-[48rem] font-sans text-[2rem] font-bold leading-[1.15] tracking-[0.02em] text-[#0C1013] dark:text-white sm:mt-5 sm:text-[2.75rem] md:mt-7 md:text-[3.25rem] lg:max-w-[56rem] lg:mt-8 lg:text-[3.75rem]"
      >
        {HOW_IT_WORKS_HEADING}
      </h2>

      <p className="mt-2.5 max-w-[42rem] font-sans text-lg font-normal leading-[1.65] tracking-[-0.01em] text-[#757472] dark:text-zinc-400 sm:mt-4 sm:max-w-[52rem] sm:text-xl md:mt-5 md:max-w-[70.875rem] md:text-[1.375rem] md:leading-[1.6] lg:mt-6">
        {HOW_IT_WORKS_DESCRIPTION}
      </p>
    </div>
  );
}
