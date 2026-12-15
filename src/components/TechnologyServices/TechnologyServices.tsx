import { TechnologyServicesGrid } from "@/components/TechnologyServices/TechnologyServicesGrid";
import { TechnologyServicesHeader } from "@/components/TechnologyServices/TechnologyServicesHeader";
import { sectionPaddingX } from "@/lib/design";

/**
 * Homepage Technology Services — static Figma Rank-Dev match.
 * Cards use a green gradient hover (all start as normal surface cards).
 */
export function TechnologyServices() {
  return (
    <section
      id="technology-services"
      aria-labelledby="technology-services-heading"
      className="w-full max-w-[100vw] bg-[#F7F6F2] pt-8 pb-8 dark:bg-[#0a0a0a] sm:pt-10 sm:pb-10 md:pt-12 md:pb-12 lg:pt-14 lg:pb-16"
    >
      <div
        className={`mx-auto flex w-full max-w-[100rem] flex-col gap-10 sm:gap-12 md:gap-14 ${sectionPaddingX.portfolio}`}
      >
        <TechnologyServicesHeader />
        <TechnologyServicesGrid />
      </div>
    </section>
  );
}
