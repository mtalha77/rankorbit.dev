"use client";

import { motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { FeaturedInCard } from "@/components/FeaturedIn/FeaturedInCard";
import {
  FEATURED_FILTERS,
  FEATURED_IN_DESCRIPTION,
  FEATURED_IN_HEADING,
  outletsForFilter,
  type FeaturedFilterId,
  type FeaturedOutlet,
} from "@/components/FeaturedIn/featured-in-data";
import { scrollRootToElement } from "@/components/SmoothScroll/scroll-root";
import { sectionPaddingX } from "@/lib/design";

const COLLAPSED_ROWS = 2;
/** Matches header anchor offset used elsewhere in the portfolio shell. */
const HEADER_SCROLL_OFFSET = -88;

/** Matches the Featured In grid column count at each Tailwind breakpoint. */
function columnsForWidth(width: number) {
  if (width >= 1280) return 5; // xl
  if (width >= 1024) return 4; // lg
  if (width >= 768) return 3; // md
  if (width >= 640) return 2; // sm
  return 1;
}

/**
 * Homepage “Featured In” — filterable equal-size publication cards
 * with a 2-row collapse / expand control.
 */
export function FeaturedIn() {
  const lenis = useLenis();
  const [filter, setFilter] = useState<FeaturedFilterId>("all");
  const [expanded, setExpanded] = useState(false);
  const [columns, setColumns] = useState(5);

  const sectionRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileScrollRefs = useRef<Array<HTMLUListElement | null>>([]);
  const [mobileCanScrollPrev, setMobileCanScrollPrev] = useState(false);
  const [mobileCanScrollNext, setMobileCanScrollNext] = useState(false);

  const outlets = useMemo(() => outletsForFilter(filter), [filter]);
  const collapsedLimit = columns * COLLAPSED_ROWS;
  const canToggle = outlets.length > collapsedLimit;
  /** Mobile (< sm): two-row scroller + arrow buttons — no Show more. */
  const isMobileLayout = columns < 2;
  const visibleOutlets =
    isMobileLayout || expanded || !canToggle
      ? outlets
      : outlets.slice(0, collapsedLimit);
  const mobileRows = useMemo(() => {
    const rows: FeaturedOutlet[][] = [[], []];
    outlets.forEach((outlet, index) => {
      rows[index % 2]?.push(outlet);
    });
    return rows.filter((row) => row.length > 0);
  }, [outlets]);

  const updateMobileScrollButtons = () => {
    const rows = mobileScrollRefs.current.filter(Boolean) as HTMLUListElement[];
    if (rows.length === 0) return;
    setMobileCanScrollPrev(rows.some((el) => el.scrollLeft > 4));
    setMobileCanScrollNext(
      rows.some(
        (el) => el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
      ),
    );
  };

  const scrollMobileRows = (direction: -1 | 1) => {
    mobileScrollRefs.current.forEach((el) => {
      if (!el) return;
      el.scrollBy({
        left: direction * el.clientWidth * 0.85,
        behavior: "smooth",
      });
    });
  };

  useEffect(() => {
    const update = () => setColumns(columnsForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    setExpanded(false);
  }, [filter]);

  useEffect(() => {
    const rows = mobileScrollRefs.current.filter(Boolean) as HTMLUListElement[];
    rows.forEach((el) => {
      el.scrollLeft = 0;
    });
    updateMobileScrollButtons();

    const onScroll = () => updateMobileScrollButtons();
    rows.forEach((el) => {
      el.addEventListener("scroll", onScroll, { passive: true });
    });
    window.addEventListener("resize", onScroll);
    return () => {
      rows.forEach((el) => {
        el.removeEventListener("scroll", onScroll);
      });
      window.removeEventListener("resize", onScroll);
    };
  }, [outlets, mobileRows.length]);

  const scrollToSectionTop = (immediate: boolean) => {
    const el = sectionRef.current;
    if (!el) return;

    if (lenis) {
      lenis.scrollTo(el, {
        offset: HEADER_SCROLL_OFFSET,
        immediate,
      });
      return;
    }

    scrollRootToElement(
      el,
      HEADER_SCROLL_OFFSET,
      immediate ? "auto" : "smooth",
    );
  };

  const handleToggle = () => {
    if (expanded) {
      // Collapse first (sync), then jump to Featured In top via Lenis/scroll root.
      // window.scrollTo is ignored inside the Lenis scroller — that left users in FAQs.
      flushSync(() => {
        setExpanded(false);
      });
      scrollToSectionTop(true);
      toggleRef.current?.focus({ preventScroll: true });
      return;
    }

    setExpanded(true);
  };

  return (
    <section
      ref={sectionRef}
      id="featured-in"
      aria-labelledby="featured-in-heading"
      className="w-full max-w-[100vw] overflow-hidden scroll-mt-28 bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24 lg:py-[7.5rem]"
    >
      <div
        className={`mx-auto flex w-full max-w-[100rem] flex-col items-center gap-8 sm:gap-10 md:gap-12 ${sectionPaddingX.portfolio}`}
      >
        <div className="mx-auto flex w-full max-w-[72rem] flex-col items-center text-center">
          <h2
            id="featured-in-heading"
            className="w-full max-w-full text-balance font-sans text-[clamp(1.35rem,5.2vw,3.5rem)] font-bold leading-[1.15] tracking-[0.02em] text-[#0C1013] dark:text-white sm:whitespace-nowrap sm:text-[clamp(1.05rem,3.6vw,3.5rem)]"
          >
            {FEATURED_IN_HEADING}
          </h2>

          <p className="mt-5 max-w-[40rem] font-sans text-base font-normal leading-[1.65] tracking-[-0.01em] text-[#757472] dark:text-zinc-400 sm:mt-6 sm:max-w-[48rem] sm:text-lg md:text-xl md:leading-[1.6]">
            {FEATURED_IN_DESCRIPTION}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Publication categories"
          className="flex w-full max-w-[56rem] flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        >
          {FEATURED_FILTERS.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(item.id)}
                className={`relative inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border px-3.5 py-2 text-center font-sans text-[12px] font-medium tracking-[-0.01em] transition-colors duration-300 sm:min-h-11 sm:px-5 sm:text-[13px] md:text-sm ${
                  selected
                    ? "border-transparent text-white dark:text-[#0C1013]"
                    : "border-[#0C1013]/15 bg-transparent text-[#757472] hover:border-[#0C1013]/40 hover:text-[#0C1013] dark:border-white/20 dark:text-zinc-400 dark:hover:border-white/40 dark:hover:text-white"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="featured-in-filter-pill"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-[#0C1013] dark:bg-white"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="relative">{item.label}</span>
              </button>
            );
          })}
        </div>

        {outlets.length === 0 ? (
          <p className="py-8 text-center font-sans text-sm text-[#757472] dark:text-zinc-400">
            No publications in this category yet.
          </p>
        ) : (
          <div className="flex w-full flex-col items-center gap-6 sm:gap-7">
            {/* Mobile: two horizontal rows + shared scroll buttons */}
            <div className="flex w-full flex-col gap-4 sm:hidden">
              <div className="flex w-full flex-col gap-3">
                {mobileRows.map((row, rowIndex) => (
                  <ul
                    key={`featured-mobile-row-${rowIndex}`}
                    ref={(node) => {
                      mobileScrollRefs.current[rowIndex] = node;
                    }}
                    data-lenis-prevent
                    className="-mx-[clamp(1rem,4vw,1.5rem)] flex w-[calc(100%+2*clamp(1rem,4vw,1.5rem))] snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-px-[max(clamp(1rem,4vw,1.5rem),calc(50%-min(39vw,9.25rem)))] px-[max(clamp(1rem,4vw,1.5rem),calc(50%-min(39vw,9.25rem)))] pb-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {row.map((outlet) => (
                      <li
                        key={outlet.id}
                        className="w-[min(78vw,18.5rem)] shrink-0 snap-center"
                      >
                        <FeaturedInCard outlet={outlet} />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>

              {outlets.length > 1 ? (
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    aria-label="Previous publications"
                    disabled={!mobileCanScrollPrev}
                    onClick={() => scrollMobileRows(-1)}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-[#0C1013] transition-[background-color,border-color,transform,color,opacity] duration-300 active:scale-95 disabled:pointer-events-none disabled:opacity-35 dark:border-white/20 dark:bg-[#141414] dark:text-white"
                  >
                    <ChevronLeft className="size-5" strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next publications"
                    disabled={!mobileCanScrollNext}
                    onClick={() => scrollMobileRows(1)}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-[#0C1013] transition-[background-color,border-color,transform,color,opacity] duration-300 active:scale-95 disabled:pointer-events-none disabled:opacity-35 dark:border-white/20 dark:bg-[#141414] dark:text-white"
                  >
                    <ChevronRight className="size-5" strokeWidth={2} />
                  </button>
                </div>
              ) : null}
            </div>

            {/* sm+: original grid + Show more */}
            <ul className="hidden w-full grid-cols-2 gap-4 sm:grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {visibleOutlets.map((outlet) => (
                <li key={outlet.id} className="h-full min-w-0">
                  <FeaturedInCard outlet={outlet} />
                </li>
              ))}
            </ul>

            {canToggle ? (
              <button
                ref={toggleRef}
                type="button"
                onClick={handleToggle}
                aria-expanded={expanded}
                className="hidden min-h-11 cursor-pointer items-center justify-center rounded-full border border-[#0C1013]/15 bg-transparent px-6 font-sans text-sm font-medium tracking-[-0.01em] text-[#0C1013] transition-colors duration-300 hover:border-[#0C1013]/40 hover:bg-[#0C1013] hover:text-white dark:border-white/20 dark:text-white dark:hover:border-white/40 dark:hover:bg-white dark:hover:text-[#0C1013] sm:inline-flex"
              >
                {expanded ? "Show less" : "Show more"}
              </button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
