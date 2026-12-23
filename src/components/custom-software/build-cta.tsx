import Image from "next/image";
import { OpenScopeButton } from "@/components/custom-software/scope-form";
import { ScrollReveal } from "@/components/custom-software/scroll-reveal";

export function BuildCta() {
  return (
    <section id="tell-us" className="relative z-10 overflow-hidden bg-[#0C1013] px-4 py-10 text-white sm:px-8 sm:py-12">
      <Image
        src="/Neon Circuitry on a Dark Horizon.png"
        alt="" aria-hidden
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#0C1013]/45" />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center text-center">
        <ScrollReveal>
          <h2 className="w-full max-w-4xl text-balance font-heading text-[26px] leading-[1.28] font-black tracking-[-0.02em] [word-spacing:0.07em] sm:text-[44px] sm:leading-[1.22]">
            Don&apos;t let your great idea die in a notebook.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.55] text-white/70 sm:text-[17px]">
            Great ideas don&apos;t stay unique for long. Talk directly with our
            Tech Lead, map out a first version, and start building before the
            opportunity window closes.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.18}>
          <OpenScopeButton className="mt-5 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium text-[#0C1013] transition hover:bg-[#05FF85]">
            Book a call
            <svg viewBox="0 0 20 20" className="size-4" aria-hidden>
              <path
                d="M4 10h12M11.5 5.5 16 10l-4.5 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </OpenScopeButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
