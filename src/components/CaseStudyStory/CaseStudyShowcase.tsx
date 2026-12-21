"use client";

import { useState } from "react";
import type { CaseStudyImage } from "@/lib/case-studies";

/** Browser-framed product view; tabs switch between the screens when there is more than one. */
export function CaseStudyShowcase({ images, url }: { images: CaseStudyImage[]; url?: string }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];
  if (!current) return null;
  const host = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";

  return (
    <div className="w-full">
      {images.length > 1 ? (
        <div role="tablist" aria-label="Product screens" className="mb-4 flex flex-wrap gap-2">
          {images.map((img, i) => (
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

      <figure className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_30px_80px_-40px_rgba(12,16,19,0.45)] dark:border-white/10 dark:bg-[#111]">
        <div className="flex items-center gap-3 border-b border-zinc-200 bg-zinc-50 px-4 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#FF5F57]" />
            <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="size-2.5 rounded-full bg-[#28C840]" />
          </span>
          {host ? (
            <span className="mx-auto max-w-[60%] truncate rounded-md bg-white px-3 py-1 font-mono text-[11px] text-zinc-500 ring-1 ring-zinc-200 dark:bg-white/5 dark:text-zinc-400 dark:ring-white/10">
              {host}
            </span>
          ) : null}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          className="block h-auto w-full"
          loading="lazy"
          decoding="async"
        />
      </figure>
    </div>
  );
}
