"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FOOTER_PRIMARY_CTA,
  FOOTER_SECONDARY_CTA,
} from "@/components/Footer/footer-content";

/** Footer CTAs — Book a Call + Start Your Project (hidden on /contact). */
export function FooterButtons() {
  const pathname = usePathname();
  const hideStartProject =
    pathname === "/contact" || pathname.startsWith("/contact/");

  return (
    <div className="relative z-10 mt-8 flex w-full flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-3.5 md:mt-10">
      <Link
        href={FOOTER_PRIMARY_CTA.href}
        className="cssbuttons-io inline-flex h-12 w-full max-w-[17rem] items-center justify-center px-8 text-[0.9375rem] font-medium tracking-[-0.02em] shadow-[0_10px_28px_rgba(18,67,43,0.28),inset_0_-2px_6px_rgba(0,0,0,.22)] sm:h-[3.15rem] sm:w-auto sm:min-w-[10.5rem] sm:px-9 sm:text-[1rem]"
      >
        <span className="whitespace-nowrap">{FOOTER_PRIMARY_CTA.label}</span>
      </Link>

      {!hideStartProject ? (
        <Link
          href={FOOTER_SECONDARY_CTA.href}
          className="cssbuttons-io inline-flex h-12 w-full max-w-[17rem] items-center justify-center px-8 text-[0.9375rem] font-medium tracking-[-0.02em] sm:h-[3.15rem] sm:w-auto sm:min-w-[10.5rem] sm:px-9 sm:text-[1rem]"
        >
          <span>{FOOTER_SECONDARY_CTA.label}</span>
        </Link>
      ) : null}
    </div>
  );
}
