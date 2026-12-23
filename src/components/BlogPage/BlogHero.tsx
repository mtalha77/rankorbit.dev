"use client";

import Image from "next/image";
import { Search } from "lucide-react";
import { BLOG_PAGE } from "@/components/BlogPage/content";
import { resolveHeroImage } from "@/components/DedicatedTeam/hero-images";
import { sectionPaddingX } from "@/lib/design";

type BlogHeroProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: () => void;
};

/**
 * Studio-aligned blog hero — photo with night-style dark veil in day + night.
 */
export function BlogHero({ query, onQueryChange, onSearch }: BlogHeroProps) {
  const { hero } = BLOG_PAGE;

  return (
    <section
      aria-labelledby="blog-page-hero-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#0a0a0a] pt-[5.75rem] pb-14 sm:pt-[6.25rem] sm:pb-16 md:pt-[7rem] md:pb-20"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Image
          src={resolveHeroImage("blog")}
          alt="" aria-hidden
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/48" />
        <div className="absolute right-[-12%] top-[-20%] size-[28rem] rounded-full bg-[#05FF85]/06 blur-3xl sm:size-[34rem]" />
        <div className="absolute inset-0 opacity-[0.2] [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
      </div>

      <div
        className={`relative mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center animate-[studioHeroFadeUp_0.65s_ease-out_both] motion-reduce:animate-none">
          <h1
            id="blog-page-hero-heading"
            className="mt-4 max-w-3xl font-sans text-[clamp(2.25rem,5.5vw,3.75rem)] font-bold leading-[1.08] tracking-[0.02em] text-white sm:mt-6 md:mt-8"
          >
            {hero.title}
          </h1>

          <div
            aria-hidden
            className="mt-5 h-1 w-14 rounded-full bg-[#05FF85] sm:mt-6 sm:w-16"
          />

          <p className="mt-5 max-w-2xl font-sans text-base leading-[1.65] tracking-[-0.01em] text-white/75 sm:text-lg md:text-xl">
            {hero.subtitle}
          </p>

          <form
            className="mt-8 mx-auto flex w-[82%] max-w-xl flex-col gap-3 sm:mt-9 sm:w-full sm:flex-row sm:items-stretch sm:justify-center sm:gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              onSearch();
            }}
            role="search"
          >
            {/* Search expand: compact until focused or filled, then grows to full width. */}
            <label
              className={`relative min-w-0 flex-1 transition-[width] duration-500 ease-[cubic-bezier(0.2,0.9,0.25,1)] sm:flex-none sm:focus-within:w-[calc(100%-8.5rem)] ${
                query ? "sm:w-[calc(100%-8.5rem)]" : "sm:w-[17rem]"
              }`}
            >
              <span className="sr-only">Search articles</span>
              <Search
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#94928E] dark:text-zinc-500"
                strokeWidth={2}
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder={hero.searchPlaceholder}
                className="h-12 w-full rounded-full border border-zinc-300/90 bg-white py-3 pr-4 pl-11 font-sans text-base tracking-[-0.01em] text-[#0C1013] outline-none transition-[border-color,box-shadow] placeholder:text-[#94928E] focus:border-[#049B56]/50 focus:ring-2 focus:ring-[#05FF85]/25 dark:border-white/15 dark:bg-[#141414] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-[#05FF85]/40 sm:h-14"
              />
            </label>
            <button
              type="submit"
              className="cssbuttons-io inline-flex h-12 shrink-0 items-center justify-center px-7 text-[16px] font-semibold leading-none tracking-[-0.01em] sm:h-14 sm:min-w-[7.5rem] sm:px-8 sm:text-[17px]"
            >
              <span>{hero.searchCta}</span>
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes studioHeroFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
