"use client";

import { useState } from "react";
import type { FigmaItem } from "@/lib/figma";
import { radius } from "@/lib/design";

type FigmaCardProps = {
  item: FigmaItem;
  /** Eager-load first few thumbnails on the page. */
  priority?: boolean;
};

/**
 * Interactive Figma card — whole surface opens the file in a new tab.
 * Missing thumbnails fall back to a green-tinted surface.
 */
export function FigmaCard({ item, priority = false }: FigmaCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex h-full min-w-0 flex-col overflow-hidden border border-zinc-200 bg-white shadow-[0px_0px_15px_rgba(0,0,0,0.06)] ring-1 ring-zinc-200/80 outline-none transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#049B56]/40 hover:shadow-[0px_12px_28px_rgba(4,155,86,0.14)] hover:ring-[#049B56]/20 focus-visible:ring-2 focus-visible:ring-[#049B56]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2] dark:border-white/10 dark:bg-zinc-900 dark:shadow-none dark:ring-white/5 dark:hover:border-[#04E885]/35 dark:hover:shadow-[0px_12px_28px_rgba(0,0,0,0.45)] dark:hover:ring-[#04E885]/20 dark:focus-visible:ring-offset-[#0a0a0a] ${radius.card16Class}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#E8F8F0] via-[#F7F6F2] to-[#D0FAE4] dark:from-zinc-800 dark:via-zinc-900 dark:to-[#0E6B4F]/40">
        {!imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.thumbnail}
            alt={item.title}
            className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center"
            aria-hidden
          >
            <span className="font-sans text-sm font-semibold tracking-wide text-[#049B56]/70 dark:text-[#8AF0AF]/60">
              Figma
            </span>
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#22211F]/20 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40 dark:from-black/40"
          aria-hidden
        />
      </div>

      <div className="flex flex-col gap-1 px-4 py-4 sm:px-5 sm:py-5 md:px-5 md:py-5 lg:px-6 lg:py-6">
        <h3 className="font-sans text-lg font-bold leading-snug tracking-[-0.02em] text-[#22211F] transition-colors duration-300 group-hover:text-[#049B56] sm:text-xl md:text-[1.25rem] dark:text-white dark:group-hover:text-[#8AF0AF]">
          {item.title}
        </h3>
        <p className="font-sans text-sm leading-relaxed tracking-[-0.01em] text-[#757472] sm:text-base dark:text-zinc-400">
          {item.subtitle}
        </p>
      </div>
    </a>
  );
}
