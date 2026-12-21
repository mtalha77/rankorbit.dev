import Link from "next/link";
import { Magnetic } from "@/components/motion/Magnetic";
import {
  FINAL_CTA_BUTTON_HREF,
  FINAL_CTA_BUTTON_LABEL,
} from "@/components/FinalCTA/final-cta-content";

/**
 * Final CTA primary — brand swipe hover, no border.
 */
export function CTAButtons() {
  return (
    <div className="mt-7 flex w-full justify-center sm:mt-8 md:mt-9">
      <Magnetic>
        <Link
          href={FINAL_CTA_BUTTON_HREF}
          className="cssbuttons-io inline-flex h-11 min-w-[10.5rem] items-center justify-center px-7 text-[0.9375rem] font-semibold leading-none tracking-[-0.015em] shadow-[0_6px_18px_rgba(12,16,19,0.12),inset_0_1px_1px_rgba(255,255,255,.16),inset_0_-2px_6px_rgba(0,0,0,.22)] sm:h-12 sm:min-w-[11.5rem] sm:px-8 sm:text-[1rem] md:h-[3.25rem] md:min-w-[12.5rem] md:shadow-[0_10px_28px_rgba(0,0,0,0.28)] md:text-[1.0625rem]"
        >
          <span>{FINAL_CTA_BUTTON_LABEL}</span>
        </Link>
      </Magnetic>
    </div>
  );
}
