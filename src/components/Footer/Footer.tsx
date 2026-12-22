import { FooterCta } from "@/components/Footer/FooterCta";
import { FooterNav } from "@/components/Footer/FooterNav";
import { FooterSocials } from "@/components/Footer/FooterSocials";
import { sectionPaddingX } from "@/lib/design";

/**
 * Site footer — Figma Rank-Dev closing CTA + minimal link row.
 * Static UI only (no motion / hover interactions).
 */
export function Footer() {
  return (
    <footer
      aria-label="Site footer"
      className="relative z-20 -mt-px w-full max-w-[100vw] bg-white dark:bg-[#0a0a0a] md:max-2xl:-mt-3"
    >
      {/* Covers FinalCTA/footer hairline that bisects Book a Call on ~13" MacBooks */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px hidden h-3 bg-white md:max-2xl:block dark:bg-[#0a0a0a]"
      />
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col items-center pt-4 pb-16 sm:pt-5 sm:pb-12 md:pt-6 md:pb-14 lg:pt-8 lg:pb-16 ${sectionPaddingX.portfolio}`}
      >
        <FooterCta />

        <div className="mt-16 w-full sm:mt-20 md:mt-24 lg:mt-[6.5rem]">
          <FooterNav />
        </div>

        <div className="mt-8 w-full sm:mt-10">
          <FooterSocials />
        </div>
      </div>
    </footer>
  );
}
