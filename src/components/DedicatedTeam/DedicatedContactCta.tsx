import Link from "next/link";
import { DEDICATED_CONTACT_CTA } from "@/components/DedicatedTeam/content";
import { sectionPaddingX } from "@/lib/design";

/** Contact / CTA — same surface + greens as the landing page. */
export function DedicatedContactCta() {
  return (
    <section
      id="contact-cta"
      aria-labelledby="dedicated-contact-heading"
      className="w-full max-w-[100vw] bg-[#F7F6F2] py-14 dark:bg-[#0a0a0a] sm:py-16 md:py-20"
    >
      <div className={`mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}>
        <div className="relative mx-auto overflow-hidden rounded-3xl border border-zinc-200 bg-white px-6 py-12 shadow-[0_16px_40px_-24px_rgba(12,16,19,0.28)] transition-[box-shadow,border-color] duration-300 hover:border-[#049B56]/30 hover:shadow-[0_22px_50px_-22px_rgba(12,16,19,0.35)] sm:px-10 sm:py-14 md:px-14 dark:border-white/10 dark:bg-[#141414] dark:hover:border-[#05FF85]/30">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-[#05FF85]/15 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-10 size-48 rounded-full bg-[#049B56]/12 blur-3xl"
          />

          <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="inline-flex h-8 items-center gap-2 rounded-full border border-zinc-300 bg-white/70 px-5 font-sans text-sm font-medium leading-none tracking-[-0.01em] text-[#22211F] dark:border-white/40 dark:bg-transparent dark:text-white sm:h-9 sm:px-6 sm:text-base">
              <span
                className="size-1.5 shrink-0 rounded-full bg-[#05FF85] sm:size-2"
                aria-hidden
              />
              {DEDICATED_CONTACT_CTA.badge}
            </p>
            <h2
              id="dedicated-contact-heading"
              className="mt-5 font-sans text-[1.75rem] font-bold leading-[1.15] tracking-[0.02em] text-[#22211F] dark:text-white sm:mt-6 sm:text-[2.25rem] md:text-[2.75rem]"
            >
              {DEDICATED_CONTACT_CTA.title}
            </h2>
            <p className="mt-4 max-w-2xl font-sans text-base leading-[1.65] tracking-[-0.01em] text-[#757472] sm:text-lg md:text-xl dark:text-zinc-400">
              {DEDICATED_CONTACT_CTA.description}
            </p>
            <div className="mt-8 flex w-full flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:justify-center sm:gap-4">
              <Link
                href={DEDICATED_CONTACT_CTA.primaryCta.href}
                className="cssbuttons-io inline-flex h-12 w-full max-w-[280px] items-center justify-center px-7 text-[16px] font-semibold leading-none tracking-[-0.01em] sm:h-14 sm:w-auto sm:min-w-[160px] sm:text-[17px]"
              >
                <span>{DEDICATED_CONTACT_CTA.primaryCta.label}</span>
              </Link>
              <Link
                href={DEDICATED_CONTACT_CTA.secondaryCta.href}
                className="inline-flex h-12 w-full max-w-[280px] items-center justify-center rounded-full border border-zinc-300 bg-white/70 px-7 text-[16px] font-medium text-[#22211F] transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#049B56]/45 hover:bg-white sm:h-14 sm:w-auto sm:min-w-[160px] sm:text-[17px] dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:border-[#05FF85]/50 dark:hover:bg-white/[0.06]"
              >
                {DEDICATED_CONTACT_CTA.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
