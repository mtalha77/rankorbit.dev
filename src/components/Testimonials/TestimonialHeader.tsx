import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import {
  TESTIMONIALS_BADGE,
  TESTIMONIALS_DESCRIPTION,
  TESTIMONIALS_HEADING,
} from "@/components/Testimonials/testimonial-content";
import { customSoftwareColors } from "@/lib/design";

type TestimonialHeaderProps = {
  hideBadge?: boolean;
  /** Dedicated / MVP / service pages — stacked section heading. */
  pageAligned?: boolean;
};

/** Centered badge + heading + supporting copy (Figma). */
export function TestimonialHeader({
  hideBadge = false,
  pageAligned = false,
}: TestimonialHeaderProps) {
  if (pageAligned) {
    return (
      <DedicatedSectionHeading
        title={TESTIMONIALS_HEADING}
        description={TESTIMONIALS_DESCRIPTION}
        titleId="testimonials-heading"
        align="center"
        stackedTitle
      />
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[72rem] flex-col items-center text-center">
      {hideBadge ? null : (
        <p className="inline-flex h-8 items-center gap-2 rounded-full border border-[#0C1013]/80 bg-transparent px-5 font-sans text-sm font-medium leading-none tracking-[-0.01em] text-[#0C1013] dark:border-white/40 dark:text-white sm:h-9 sm:px-6 sm:text-base">
          <span
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: customSoftwareColors.accent }}
            aria-hidden
          />
          {TESTIMONIALS_BADGE}
        </p>
      )}

      <h2
        id="testimonials-heading"
        className={`${hideBadge ? "mt-0" : "mt-7 sm:mt-8"} w-full max-w-full text-balance font-sans text-[clamp(1.35rem,5.2vw,3.5rem)] font-bold leading-[1.15] tracking-[0.02em] text-[#0C1013] dark:text-white sm:whitespace-nowrap sm:text-[clamp(1.05rem,3.6vw,3.5rem)]`}
      >
        {TESTIMONIALS_HEADING}
      </h2>

      <p className="mt-5 max-w-[40rem] font-sans text-base font-normal leading-[1.65] tracking-[-0.01em] text-[#757472] dark:text-zinc-400 sm:mt-6 sm:max-w-[48rem] sm:text-lg md:text-xl md:leading-[1.6]">
        {TESTIMONIALS_DESCRIPTION}
      </p>
    </div>
  );
}
