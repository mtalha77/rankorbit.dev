import {
  TECH_SERVICES_BADGE,
  TECH_SERVICES_DESCRIPTION,
  TECH_SERVICES_HEADING_ACCENT,
  TECH_SERVICES_HEADING_LEAD,
} from "@/components/TechnologyServices/technology-services-content";
import { customSoftwareColors } from "@/lib/design";

/** Eyebrow + title + support copy for Technology Services. */
export function TechnologyServicesHeader() {
  return (
    <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col items-center px-1 text-center">
      <p className="inline-flex h-7 items-center gap-2 rounded-full border border-zinc-300 bg-white/70 px-5 font-sans text-sm font-semibold leading-none tracking-[-0.01em] text-[#22211F] dark:border-white/40 dark:bg-transparent dark:text-white sm:h-8 sm:px-6 sm:text-base md:text-lg">
        <span
          className="size-1.5 shrink-0 rounded-full sm:size-2"
          style={{ backgroundColor: customSoftwareColors.accent }}
          aria-hidden
        />
        {TECH_SERVICES_BADGE}
      </p>

      <h2
        id="technology-services-heading"
        className="mt-5 font-sans text-[1.75rem] font-bold leading-[1.15] tracking-[0.02em] text-[#22211F] dark:text-white sm:mt-6 sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem]"
      >
        {TECH_SERVICES_HEADING_LEAD}{" "}
        <span
          className="bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(105deg, #049B56 0%, #04E885 45%, #8AF0AF 100%)",
          }}
        >
          {TECH_SERVICES_HEADING_ACCENT}
        </span>
      </h2>

      <p className="mt-4 max-w-2xl font-sans text-[1.0625rem] font-normal leading-[1.65] tracking-[-0.01em] text-[#757472] dark:text-zinc-400 sm:mt-5 sm:text-xl">
        {TECH_SERVICES_DESCRIPTION}
      </p>
    </div>
  );
}
