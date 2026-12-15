"use client";

import Image from "next/image";
import { forwardRef } from "react";
import type { IndustryRow } from "@/components/Industries/industries-content";
import { radius } from "@/lib/design";

type IndustryStickySlideProps = {
  industry: IndustryRow;
  index: number;
};

const nameClass =
  "font-sans font-normal leading-[1.08] tracking-[-0.03em] text-[#0C1013] dark:text-white text-[clamp(1.85rem,4.2vw,5rem)]";

const descriptionClass =
  "font-sans text-xl font-normal leading-[1.5] tracking-[-0.01em] text-[#0C1013] sm:text-[1.375rem] md:text-[1.5rem] md:leading-[1.55] lg:text-[1.75rem] xl:text-[1.875rem] dark:text-white";

/**
 * One sticky full-viewport industry slide — next slide covers this on scroll.
 * Left: industry name. Right: supporting description.
 */
export const IndustryStickySlide = forwardRef<
  HTMLDivElement,
  IndustryStickySlideProps
>(function IndustryStickySlide({ industry, index }, ref) {
  return (
    <div
      ref={ref}
      className="sticky top-0 flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#F7F6F2] px-4 dark:bg-[#0a0a0a] sm:px-6 md:px-8 lg:px-10 xl:px-12"
      style={{ zIndex: index + 1 }}
    >
      {/* Below lg — stacked image + name + description, vertically centered */}
      <div className="mx-auto flex w-full max-w-[22rem] flex-col justify-center sm:max-w-[26rem] lg:hidden">
        <div
          className={`relative mx-auto aspect-[4/3] w-full max-h-[min(42dvh,20rem)] overflow-hidden ${radius.card24Class} bg-zinc-200 shadow-[0_16px_40px_-16px_rgba(12,16,19,0.35)] dark:bg-zinc-800`}
        >
          <Image
            src={industry.imageSrc}
            alt={industry.imageAlt}
            fill
            sizes="92vw"
            className="object-cover"
            style={{
              objectPosition: industry.imagePosition ?? "center center",
            }}
            priority={index === 0}
          />
        </div>
        <div className="mt-5 text-center sm:mt-6">
          <p className={nameClass}>{industry.leftLabel}</p>
          <p className={`mx-auto mt-2.5 max-w-[28rem] sm:mt-3 ${descriptionClass}`}>
            {industry.description}
          </p>
        </div>
      </div>

      {/* lg+ — name left, image center, description right */}
      <div className="mx-auto hidden w-full max-w-[100rem] grid-cols-[minmax(0,0.85fr)_minmax(0,52%)_minmax(0,0.95fr)] items-center gap-3 lg:grid xl:grid-cols-[minmax(0,0.8fr)_minmax(0,54%)_minmax(0,1fr)] xl:gap-5 2xl:grid-cols-[minmax(0,1fr)_minmax(26rem,48%)_minmax(0,1.1fr)] 2xl:gap-8">
        <div className="flex min-h-[8rem] min-w-0 items-center justify-end overflow-hidden">
          <p
            className={`${nameClass} w-full max-w-full text-balance text-right pr-2 lg:pr-3 xl:pr-4 2xl:pr-5`}
          >
            {industry.leftLabel}
          </p>
        </div>

        <div
          className={`relative z-10 aspect-[4/3] w-full overflow-hidden ${radius.card24Class} bg-zinc-200 shadow-[0_12px_40px_rgba(12,16,19,0.10)] dark:bg-zinc-800 dark:shadow-none`}
        >
          <Image
            src={industry.imageSrc}
            alt={industry.imageAlt}
            fill
            sizes="(max-width: 1536px) 54vw, 48vw"
            className="object-cover"
            style={{
              objectPosition: industry.imagePosition ?? "center center",
            }}
            priority={index === 0}
          />
        </div>

        <div className="flex min-h-[8rem] min-w-0 items-center overflow-hidden">
          <p
            className={`${descriptionClass} w-full max-w-[28rem] pl-2 text-left lg:max-w-[30rem] lg:pl-3 xl:max-w-[34rem] xl:pl-4 2xl:pl-5`}
          >
            {industry.description}
          </p>
        </div>
      </div>
    </div>
  );
});
