import { InnovationWordmark } from "@/components/Innovation/InnovationWordmark";
import { sectionPaddingX } from "@/lib/design";

/**
 * Homepage Innovation wordmark — Figma Rank-Dev stacked type.
 * Hollow outline + scroll-scrubbed fill / unfill (AnimatedFillText).
 */
export function Innovation() {
  return (
    <section
      id="innovation"
      aria-labelledby="innovation-heading"
      className="w-full max-w-[100vw] overflow-x-clip overflow-y-visible bg-[#F7F6F2] py-8 dark:bg-[#0a0a0a] sm:py-10 md:py-12 lg:py-16"
    >
      <div
        className={`relative z-10 mx-auto w-full max-w-[100rem] overflow-visible ${sectionPaddingX.portfolio}`}
      >
        <InnovationWordmark />
      </div>
    </section>
  );
}
