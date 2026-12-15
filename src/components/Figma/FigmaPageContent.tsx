import { FigmaGrid } from "@/components/Figma/FigmaGrid";
import { FigmaHeader } from "@/components/Figma/FigmaHeader";
import { FIGMA_ITEMS } from "@/lib/figma";
import { sectionPaddingX } from "@/lib/design";

/** Full Figma catalogue body used on `/figma`. */
export function FigmaPageContent() {
  return (
    <section
      aria-labelledby="figma-page-heading"
      className="w-full max-w-[100vw] bg-[#F7F6F2] pt-24 pb-12 dark:bg-[#0a0a0a] sm:pt-28 sm:pb-14 md:pt-32 md:pb-16 lg:pt-36 lg:pb-20"
    >
      <div
        className={`mx-auto flex w-full max-w-[100rem] flex-col gap-10 sm:gap-12 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <FigmaHeader variant="page" headingId="figma-page-heading" />
        <FigmaGrid items={FIGMA_ITEMS} priorityCount={3} />
      </div>
    </section>
  );
}
