"use client";

import Image from "next/image";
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

export function VibeRescueHero() {
  const openForm = useScopeForm();

  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#0C1013] lg:h-dvh">
      <Image
        src="/banner.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="h-full w-full object-cover object-[35%_center] sm:object-[22%_center]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0C1013_0%,rgba(12,16,19,0.88)_28%,rgba(12,16,19,0.55)_55%,rgba(12,16,19,0.72)_100%)] lg:bg-[linear-gradient(90deg,#0C1013_0%,rgba(12,16,19,0.97)_18%,rgba(12,16,19,0.88)_34%,rgba(12,16,19,0.68)_48%,rgba(12,16,19,0.42)_62%,rgba(12,16,19,0.22)_74%,rgba(12,16,19,0.08)_86%,rgba(12,16,19,0)_100%)]"
      />
      <SiteHeader />

      <main className="relative z-10 flex min-h-dvh items-start px-4 pt-24 pb-10 sm:px-8 sm:pb-12 lg:h-full lg:min-h-0 lg:items-center lg:overflow-hidden lg:pb-10">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,420px)] lg:gap-10">
          <div className="text-left">
            <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-white uppercase sm:text-[13px]">
              <span className="size-1.5 rounded-full bg-[#05FF85]" />
              Vibe code rescue
            </p>

            <h1 className="font-heading mt-3 max-w-xl text-[28px] leading-[1.1] font-black tracking-[-0.035em] text-white sm:mt-4 sm:text-[48px] lg:text-[56px]">
              Your vibe-coded app is stuck. We make it{" "}
              <span className="text-[#05FF85]">shippable</span>.
            </h1>

            <p className="mt-4 max-w-lg text-[15px] leading-[1.55] font-medium text-white/85 sm:mt-5 sm:text-[18px]">
              AI scaffolding got you most of the way. We audit, stabilize, and
              finish what Cursor started—so you own clean, launch-ready software.
            </p>

            <Image
              src="/custom-software/clutch_section_1761763524.svg"
              alt="Clutch 4.9 out of 5 from 62 client reviews"
              width={276}
              height={38}
              className="mt-5 h-7 w-auto sm:mt-6 sm:h-9"
            />
          </div>

          <section
            id="book"
            className="relative w-full max-w-[440px] justify-self-center overflow-hidden rounded-[24px] border border-white bg-white text-center shadow-[0_24px_50px_-28px_rgba(12,16,19,0.4)] sm:rounded-[28px] lg:max-w-none lg:justify-self-stretch"
          >
            <div className="px-4 py-5 sm:px-6 sm:py-7">
              <h2 className="font-heading text-[17px] leading-[1.25] font-bold tracking-[-0.03em] text-[#0C1013] sm:text-[22px]">
                Get a rescue assessment
              </h2>
              <p className="mt-1.5 text-[13px] text-[#555555] sm:text-[15px]">
                Free 30-minute call with our Tech Lead.
              </p>

              <h3 className="font-heading mt-5 text-[14px] font-bold tracking-[-0.01em] text-[#0C1013] sm:text-[16px]">
                What&apos;s broken?
              </h3>

              <div className="mt-3 grid grid-cols-1 gap-2.5">
                {RESCUE_PROBLEM_OPTIONS.map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => openForm({ step: 2, service: label })}
                    className="group flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#05C46C]/25 bg-gradient-to-r from-[#E7FFF3] to-[#5EE8A0] px-3.5 py-2 text-left text-[13px] font-semibold text-[#0C1013] transition duration-200 sm:min-h-[48px] sm:border-[#0C1013]/10 sm:bg-none sm:bg-[#F5F7F6] sm:px-4 sm:text-[14px] sm:hover:border-[#0C1013] sm:hover:bg-white"
                  >
                    <span>{label}</span>
                    <span className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-[#0C1013] ring-1 ring-[#0C1013]/10 transition duration-200 group-hover:bg-[#05FF85] group-hover:ring-[#05FF85]">
                      <span className="flex transition-transform duration-300 ease-out group-hover:translate-x-8">
                        <ArrowRight />
                      </span>
                      <span className="absolute flex -translate-x-8 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:delay-200">
                        <ArrowRight />
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              <p className="mt-3.5 inline-flex items-center justify-center gap-2 text-[13px] font-medium text-[#555555]">
                <span className="size-1.5 rounded-full bg-[#05FF85]" />
                Takes under a minute
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
