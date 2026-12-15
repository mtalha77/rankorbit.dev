import {
  INDUSTRIES_BADGE,
  INDUSTRIES_DESCRIPTION,
  INDUSTRIES_HEADING,
} from "@/components/Industries/industries-content";
import { customSoftwareColors } from "@/lib/design";

/** Centered badge + heading + body for Industry we served. */
export function IndustriesHeader() {
  return (
    <div className="mx-auto flex max-w-[54rem] flex-col items-center text-center">
      <p className="inline-flex h-8 items-center gap-2 rounded-full border border-zinc-300/90 bg-transparent px-5 font-sans text-sm font-medium leading-none tracking-[-0.01em] text-[#22211F] dark:border-white/25 dark:text-white sm:h-9 sm:px-6 sm:text-base">
        <span
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: customSoftwareColors.accent }}
          aria-hidden
        />
        {INDUSTRIES_BADGE}
      </p>

      <h2
        id="industries-heading"
        className="mt-7 max-w-[48rem] font-sans text-[2rem] font-bold leading-[1.15] tracking-[0.02em] text-[#0C1013] dark:text-white sm:mt-8 sm:text-[2.75rem] md:text-[3.25rem] lg:text-[3.75rem]"
      >
        {INDUSTRIES_HEADING}
      </h2>

      <p className="mt-5 max-w-[42rem] font-sans text-base font-normal leading-[1.65] tracking-[-0.01em] text-[#757472] dark:text-zinc-400 sm:mt-6 sm:text-lg md:text-xl">
        {INDUSTRIES_DESCRIPTION}
      </p>
    </div>
  );
}
