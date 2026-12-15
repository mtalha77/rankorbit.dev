import Link from "next/link";
import { FigmaGrid } from "@/components/Figma/FigmaGrid";
import { FigmaHeader } from "@/components/Figma/FigmaHeader";
import {
  FIGMA_VIEW_ALL_HREF,
  FIGMA_VIEW_ALL_LABEL,
} from "@/components/Figma/figma-content";
import { FEATURED_FIGMA_ITEMS } from "@/lib/figma";
import { sectionPaddingX } from "@/lib/design";

/**
 * Homepage Figma preview — 3 featured cards after Industries.
 */
export function Figma() {
  return (
    <section
      id="figma"
      aria-labelledby="figma-heading"
      className="w-full max-w-[100vw] bg-[#F7F6F2] pt-8 pb-8 dark:bg-[#0a0a0a] sm:pt-10 sm:pb-10 md:pt-12 md:pb-12 lg:pt-14 lg:pb-16"
    >
      <div
        className={`mx-auto flex w-full max-w-[100rem] flex-col gap-10 sm:gap-12 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <FigmaHeader headingId="figma-heading" />
        <FigmaGrid items={FEATURED_FIGMA_ITEMS} priorityCount={3} />
        <div className="flex justify-center">
          <Link
            href={FIGMA_VIEW_ALL_HREF}
            className="group inline-flex items-center gap-2 font-sans text-base font-semibold tracking-[-0.01em] text-[#049B56] transition-colors duration-200 hover:text-[#026046] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#049B56]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2] dark:text-[#8AF0AF] dark:hover:text-white dark:focus-visible:ring-offset-[#0a0a0a] sm:text-lg"
          >
            {FIGMA_VIEW_ALL_LABEL}
            <span
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
