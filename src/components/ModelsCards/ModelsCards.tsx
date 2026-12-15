"use client";

import type { MouseEvent } from "react";
import { useLenis } from "lenis/react";
import { MODELS } from "@/lib/models";
import type { ModelSlug } from "@/lib/models";
import { ArrowIcon } from "@/components/icons/ArrowIcon";

/** Matches `scroll-mt-24` on detail blocks + fixed header clearance */
const DETAILS_SCROLL_OFFSET = -96;

function useScrollToModelDetails() {
  const lenis = useLenis();

  return (e: MouseEvent<HTMLAnchorElement>, slug: ModelSlug) => {
    const el = document.getElementById(slug);
    if (!el) return;

    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(el, { offset: DETAILS_SCROLL_OFFSET });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
}

function ModelGlyph({ index }: { index: number }) {
  // Simple inline "image" so we don't depend on extra assets.
  const glyphs = [
    "M12 16c2.2-2.2 3.3-4.8 3.3-7.7C15.3 4.4 12 1 8 1S.7 4.4.7 8.3C.7 11.2 1.8 13.8 4 16",
    "M2 6h12M2 10h12M6 2v12",
    "M3 13l3-3 2 2 5-6",
    "M2 12l4-4 3 3 5-7",
    "M4 5h8v8H4z",
    "M8 1l7 7-7 7-7-7z",
  ] as const;
  const d = glyphs[index % glyphs.length];
  return (
    <svg viewBox="0 0 16 16" className="h-10 w-10 text-zinc-700 dark:text-white/80">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ModelsCards() {
  const scrollToDetails = useScrollToModelDetails();

  return (
    <section className="w-full bg-zinc-100 px-4 pb-16 dark:bg-[#0a0a0a] sm:px-6 md:px-8">
      <div className="mx-auto max-w-[120rem]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MODELS.map((model, index) => (
            <article
              key={model.slug}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white/90 shadow-lg ring-1 ring-zinc-200/80 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:ring-zinc-300/80 dark:border-white/5 dark:bg-zinc-900/55 dark:ring-white/5 dark:hover:border-white/10 dark:hover:ring-white/10"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                <div className={`absolute inset-0 bg-gradient-to-br ${model.accent}`} aria-hidden />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.10),transparent_55%)]" aria-hidden />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-zinc-300/90 bg-white/70 shadow-[0_0_0_1px_rgba(0,0,0,0.04)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-[1.03] dark:border-white/10 dark:bg-black/30 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
                    <ModelGlyph index={index} />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-zinc-200 p-5 dark:border-white/5">
                <h3 className="font-sans text-lg font-bold leading-snug tracking-tight text-zinc-950 dark:text-white sm:text-xl">
                  {model.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {model.description}
                </p>

                <div className="mt-1 flex items-center justify-between gap-4">
                  <a
                    href={`#${model.slug}`}
                    onClick={(e) => scrollToDetails(e, model.slug)}
                    className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                    aria-label={`View details for ${model.title}`}
                  >
                    View details
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </a>

                  <span className="rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-wide text-zinc-600 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-300">
                    Model {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

