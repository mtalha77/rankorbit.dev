"use client";

import { useState } from "react";
import type { CaseStudyImage } from "@/lib/case-studies";

/** Laptop frame; the 16:10 screen shows the top of the page. */
function LaptopFrame({ image }: { image: CaseStudyImage }) {
  return (
    <div className="w-full">
      <div className="relative rounded-t-[1rem] bg-[#1c1c1e] p-[1.4%] pb-[1.8%] shadow-[0_40px_90px_-40px_rgba(12,16,19,0.6)] ring-1 ring-black/40 sm:rounded-t-[1.5rem]">
        <span className="absolute top-[0.5%] left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-zinc-600" aria-hidden />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.3rem] bg-white sm:rounded-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 h-full w-full object-cover object-top"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
      <div className="relative -mx-[5%] h-2.5 rounded-b-[0.9rem] bg-gradient-to-b from-[#d4d4d8] to-[#9a9aa0] shadow-[0_18px_28px_-12px_rgba(0,0,0,0.45)] sm:h-4 dark:from-[#3a3a3c] dark:to-[#1c1c1e]">
        <span className="absolute top-0 left-1/2 h-1/2 w-[14%] -translate-x-1/2 rounded-b-md bg-black/15" aria-hidden />
      </div>
    </div>
  );
}

/** Phone frame with a camera island; the screen shows the top of the page. */
function PhoneFrame({ image, className = "" }: { image: CaseStudyImage; className?: string }) {
  return (
    <div
      className={`relative rounded-[2rem] bg-[#111] p-[5px] shadow-[0_30px_60px_-24px_rgba(12,16,19,0.7)] ring-1 ring-black/50 ${className}`}
    >
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.65rem] bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          className="absolute inset-0 h-full w-full object-cover object-top"
          loading="lazy"
          decoding="async"
        />
        <span className="absolute top-1.5 left-1/2 h-4 w-[30%] -translate-x-1/2 rounded-full bg-black" aria-hidden />
      </div>
    </div>
  );
}

/**
 * Product screens in device frames: desktop views in a laptop (tabs switch between them)
 * with the first mobile view on a phone beside it, and any other mobile views in a row below.
 */
export function CaseStudyShowcase({ desktop, phones = [] }: { desktop: CaseStudyImage[]; phones?: CaseStudyImage[] }) {
  const [active, setActive] = useState(0);
  const current = desktop[active] ?? desktop[0];
  const leadPhone = current ? phones[0] : undefined;
  const rowPhones = current ? phones.slice(1) : phones;

  return (
    <div className="w-full">
      {desktop.length > 1 ? (
        <div role="tablist" aria-label="Product screens" className="mb-6 flex flex-wrap gap-2">
          {desktop.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full border px-4 py-1.5 font-sans text-sm font-medium transition ${
                i === active
                  ? "border-[#049B56] bg-[#049B56] text-white dark:border-[#05FF85] dark:bg-[#05FF85] dark:text-[#0a0a0a]"
                  : "border-zinc-300 text-zinc-700 hover:border-[#049B56]/60 dark:border-white/20 dark:text-zinc-300 dark:hover:border-[#05FF85]/60"
              }`}
            >
              {img.label}
            </button>
          ))}
        </div>
      ) : null}

      {current ? (
        <div className={`relative ${leadPhone ? "sm:pr-[12%] sm:pb-6" : "sm:px-[6%]"}`}>
          <LaptopFrame image={current} />
          {leadPhone ? (
            <figure className="mx-auto mt-10 w-[48%] max-w-[230px] sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:w-[21%] sm:max-w-none">
              <PhoneFrame image={leadPhone} className="transition duration-500 hover:-translate-y-2" />
              <figcaption className="sr-only">{leadPhone.label}</figcaption>
            </figure>
          ) : null}
        </div>
      ) : null}

      {rowPhones.length > 0 ? (
        <div
          className={`grid gap-6 ${current ? "mt-14" : ""} ${
            rowPhones.length >= 4
              ? "grid-cols-2 sm:grid-cols-4"
              : rowPhones.length === 1
                ? "mx-auto max-w-[230px] grid-cols-1"
                : "mx-auto max-w-[520px] grid-cols-2"
          }`}
        >
          {rowPhones.map((p) => (
            <figure key={p.src} className="group text-center">
              <PhoneFrame image={p} className="transition duration-500 group-hover:-translate-y-2" />
              <figcaption className="mt-4 font-sans text-sm font-medium text-[#0C1013] dark:text-white">{p.label}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}
    </div>
  );
}
