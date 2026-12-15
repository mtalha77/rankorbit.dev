import { Bodoni_Moda } from "next/font/google";
import { FooterButtons } from "@/components/Footer/FooterButtons";
import {
  FOOTER_HEADING_LINES,
  FOOTER_SUPPORT,
} from "@/components/Footer/footer-content";

const displaySerif = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/**
 * Closing CTA block — serif headline + support + buttons.
 */
export function FooterCta() {
  return (
    <div className="mx-auto flex w-full max-w-[44rem] flex-col items-center px-1 text-center">
      <h2
        id="footer-heading"
        className={`${displaySerif.className} text-[2.35rem] font-normal leading-[1.02] tracking-[-0.01em] text-[#0C1013] sm:text-[3rem] sm:leading-[1] md:text-[3.65rem] lg:text-[4.15rem] dark:text-white`}
      >
        {FOOTER_HEADING_LINES.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>

      <p className="mt-5 max-w-[28rem] font-sans text-[0.9375rem] font-normal leading-[1.55] tracking-[-0.01em] text-[#6B6B6B] sm:mt-6 sm:max-w-[32rem] sm:text-[1rem] md:text-[1.0625rem] dark:text-zinc-400">
        {FOOTER_SUPPORT}
      </p>

      <FooterButtons />
    </div>
  );
}
