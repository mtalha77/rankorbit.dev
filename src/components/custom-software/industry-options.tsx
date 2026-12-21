"use client";

import { useScopeForm } from "@/components/custom-software/scope-form";
import { INDUSTRIES } from "@/lib/industries";
import { INDUSTRY_BUILDER } from "@/lib/industry-builder";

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

export function IndustryOptions() {
  const openForm = useScopeForm();

  return (
    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:mt-3 sm:grid-cols-2 sm:gap-2.5">
      {INDUSTRIES.map((label) =>
        label === "Something Else" ? (
          <div key={label} className="flex justify-center sm:col-span-2">
            <button
              type="button"
              onClick={() => openForm({ industry: label, step: 2 })}
              className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#05C46C]/25 bg-gradient-to-r from-[#E7FFF3] to-[#5EE8A0] px-3.5 py-2 text-left text-[13px] font-semibold text-[#0C1013] transition duration-200 sm:min-h-[52px] sm:max-w-[calc(50%-0.3125rem)] sm:border-[#0C1013]/10 sm:bg-none sm:bg-[#F5F7F6] sm:px-4 sm:text-[15px] sm:hover:border-[#0C1013] sm:hover:bg-white"
            >
              <span className="min-w-0">
                <span className="block">{label}</span>
                <span className="mt-0.5 hidden truncate text-[12px] font-normal text-[#555555] sm:block">
                  {INDUSTRY_BUILDER[label].blurb}
                </span>
              </span>
              <span className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-[#0C1013] ring-1 ring-[#0C1013]/10 transition duration-200 group-hover:bg-[#05FF85] group-hover:ring-[#05FF85]">
                <span className="flex transition-transform duration-300 ease-out group-hover:translate-x-8">
                  <ArrowRight />
                </span>
                <span className="absolute flex -translate-x-8 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:delay-200">
                  <ArrowRight />
                </span>
              </span>
            </button>
          </div>
        ) : (
          <button
            key={label}
            type="button"
            onClick={() => openForm({ industry: label, step: 2 })}
            className="group flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#05C46C]/25 bg-gradient-to-r from-[#E7FFF3] to-[#5EE8A0] px-3.5 py-2 text-left text-[13px] font-semibold text-[#0C1013] transition duration-200 sm:min-h-[52px] sm:border-[#0C1013]/10 sm:bg-none sm:bg-[#F5F7F6] sm:px-4 sm:text-[15px] sm:hover:border-[#0C1013] sm:hover:bg-white"
          >
            <span className="min-w-0">
                <span className="block">{label}</span>
                <span className="mt-0.5 hidden truncate text-[12px] font-normal text-[#555555] sm:block">
                  {INDUSTRY_BUILDER[label].blurb}
                </span>
              </span>
            <span className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-[#0C1013] ring-1 ring-[#0C1013]/10 transition duration-200 group-hover:bg-[#05FF85] group-hover:ring-[#05FF85]">
              <span className="flex transition-transform duration-300 ease-out group-hover:translate-x-8">
                <ArrowRight />
              </span>
              <span className="absolute flex -translate-x-8 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:delay-200">
                <ArrowRight />
              </span>
            </span>
          </button>
        ),
      )}
    </div>
  );
}
