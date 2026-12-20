import {
  FIGMA_BADGE,
  FIGMA_DESCRIPTION,
  FIGMA_HEADING_ACCENT,
  FIGMA_HEADING_LEAD,
  FIGMA_PAGE_DESCRIPTION,
  FIGMA_PAGE_HEADING_ACCENT,
  FIGMA_PAGE_HEADING_LEAD,
} from "@/components/Figma/figma-content";
import { customSoftwareColors } from "@/lib/design";

type FigmaHeaderProps = {
  headingId: string;
  /** Homepage preview vs full `/figma` catalogue. */
  variant?: "section" | "page";
};

/** Eyebrow + title + support copy for Figma showcase. */
export function FigmaHeader({
  headingId,
  variant = "section",
}: FigmaHeaderProps) {
  const isPage = variant === "page";
  const lead = isPage ? FIGMA_PAGE_HEADING_LEAD : FIGMA_HEADING_LEAD;
  const accent = isPage ? FIGMA_PAGE_HEADING_ACCENT : FIGMA_HEADING_ACCENT;
  const description = isPage ? FIGMA_PAGE_DESCRIPTION : FIGMA_DESCRIPTION;
  // The /figma page title is its main heading; on the homepage it stays a section heading.
  const Heading = isPage ? "h1" : "h2";

  return (
    <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col items-center px-1 text-center">
      <p className="inline-flex h-7 items-center gap-2 rounded-full border border-zinc-300 bg-white/70 px-5 font-sans text-sm font-semibold leading-none tracking-[-0.01em] text-[#22211F] dark:border-white/40 dark:bg-transparent dark:text-white sm:h-8 sm:px-6 sm:text-base md:text-lg">
        <span
          className="size-1.5 shrink-0 rounded-full sm:size-2"
          style={{ backgroundColor: customSoftwareColors.accent }}
          aria-hidden
        />
        {FIGMA_BADGE}
      </p>

      <Heading
        id={headingId}
        className="mt-5 font-sans text-[1.75rem] font-bold leading-[1.15] tracking-[0.02em] text-[#22211F] dark:text-white sm:mt-6 sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem]"
      >
        {lead}{" "}
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(105deg, #049B56 0%, #04E885 45%, #8AF0AF 100%)",
          }}
        >
          {accent}
        </span>
      </Heading>

      <p className="mt-4 max-w-2xl font-sans text-[1.0625rem] font-normal leading-[1.65] tracking-[-0.01em] text-[#757472] dark:text-zinc-400 sm:mt-5 sm:text-xl">
        {description}
      </p>
    </div>
  );
}
