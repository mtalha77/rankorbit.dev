import {
  TRUSTED_COMPANIES_HEADING,
  TRUSTED_LOGOS_ROW_A,
  TRUSTED_LOGOS_ROW_B,
} from "@/components/TrustedCompanies/trusted-logos";
import { TrustedLogoMarquee } from "@/components/TrustedCompanies/TrustedLogoMarquee";

/**
 * Homepage “Trusted by leading companies” —
 * dual marquees scrolling in opposite directions.
 */
export function TrustedCompanies() {
  return (
    <section
      id="trusted-companies"
      aria-labelledby="trusted-companies-heading"
      className="w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] pt-8 pb-6 dark:bg-[#0a0a0a] sm:pt-10 sm:pb-8 md:pt-12 md:pb-10 lg:pt-14 lg:pb-12"
    >
      <h2
        id="trusted-companies-heading"
        className="mb-10 px-4 text-balance text-center font-sans text-lg font-semibold uppercase tracking-[0.16em] text-[#757472] dark:text-zinc-400 sm:mb-12 sm:text-2xl sm:tracking-[0.2em] md:mb-14 md:text-3xl lg:text-4xl"
      >
        {TRUSTED_COMPANIES_HEADING}
      </h2>

      <div className="relative flex w-full flex-col gap-8 sm:gap-10 md:gap-12">
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#F7F6F2] to-transparent dark:from-[#0a0a0a] sm:w-20 md:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#F7F6F2] to-transparent dark:from-[#0a0a0a] sm:w-20 md:w-28" />

        <TrustedLogoMarquee
          logos={TRUSTED_LOGOS_ROW_A}
          direction="left"
          durationSec={78}
        />
        <TrustedLogoMarquee
          logos={TRUSTED_LOGOS_ROW_B}
          direction="right"
          durationSec={86}
        />
      </div>
    </section>
  );
}
