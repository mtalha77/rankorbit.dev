"use client";

import { ClutchProof } from "@/components/custom-software/clutch-proof";
import { UpworkProof } from "@/components/custom-software/upwork-proof";
import { SiteHeader } from "@/components/custom-software/site-header";
import { useScopeForm } from "@/components/custom-software/scope-form";
import { RESCUE_PROBLEM_OPTIONS } from "@/lib/scope-form-options";

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      className="size-[18px] shrink-0"
    >
      <path
        d="M4 10h12M11.5 5.5 16 10l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const RESCUE_FACTS = [
  "Free 30-minute call",
  "ISO 27001 certified parent company",
  "Code stays in your repos",
  "You own the fixed code",
] as const;

/** Rescue hero: no photo, one promise, a real review and the assessment card. Follows the page theme. */
export function VibeRescueHero() {
  const openForm = useScopeForm();

  return (
    <div className="relative overflow-x-clip">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_at_top,rgba(5,255,133,0.16),transparent_62%)]"
      />
      <SiteHeader />

      <main className="relative z-10 px-4 pt-28 pb-10 sm:px-8 sm:pt-36 sm:pb-14">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,460px)] lg:gap-14">
          <div className="text-left">
            <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.16em] text-[#0C1013] uppercase">
              <span className="size-1.5 rounded-full bg-[#05FF85]" />
              Vibe code rescue
            </p>

            <h1 className="font-heading mt-4 max-w-xl text-[32px] leading-[1.12] font-black text-[#0C1013] sm:text-[52px] lg:text-[60px]">
              Your vibe-coded app is stuck. We make it{" "}
              <span className="text-[#049B56]">shippable</span>.
            </h1>

            <p className="mt-5 max-w-lg text-[18px] leading-[1.5] font-medium text-[#555555] sm:text-[21px]">
              We audit, stabilize and finish what your AI tools started, so you own software that is ready to launch.
            </p>

            <ClutchProof className="mt-7 border-l-2 border-[#05C46C] pl-4" />
            <UpworkProof className="mt-5" />
          </div>

          <section
            id="book"
            className="relative w-full max-w-[460px] justify-self-center overflow-hidden rounded-[28px] border border-[#0C1013]/10 bg-white px-4 py-6 text-center shadow-[0_30px_70px_-40px_rgba(12,16,19,0.45)] sm:px-7 sm:py-8 lg:max-w-none lg:justify-self-stretch"
          >
            <h2 className="font-heading text-[22px] font-bold text-[#0C1013] sm:text-[28px]">
              Get a free rescue assessment
            </h2>
            <ul aria-label="Good to know before you book" className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {RESCUE_FACTS.map((fact) => (
                <li
                  key={fact}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#05FF85]/15 px-3 py-1 text-[13px] font-semibold text-[#0C1013]"
                >
                  <span aria-hidden>✓</span>
                  {fact}
                </li>
              ))}
            </ul>

            <h3 className="font-heading mt-6 text-[16px] font-bold text-[#0C1013] sm:text-[19px]">
              What&apos;s broken?
            </h3>

            <div className="mt-3 grid grid-cols-1 gap-2.5">
              {RESCUE_PROBLEM_OPTIONS.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => openForm({ step: 2, service: label })}
                  className="group flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#0C1013]/10 bg-[#F5F7F6] px-4 py-2 text-left text-[15px] font-semibold text-[#0C1013] transition duration-200 hover:border-[#0C1013] hover:bg-white"
                >
                  <span>{label}</span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-[#0C1013] ring-1 ring-[#0C1013]/10 transition duration-200 group-hover:bg-[#05FF85] group-hover:ring-[#05FF85]">
                    <ArrowRight />
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-4 text-[14px] text-[#555555]">Pick one, add your details, and book. Two steps.</p>
          </section>
        </div>
      </main>
    </div>
  );
}
