"use client";

import { useEffect, useRef, useState } from "react";
import { splitStackedTitle } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { MVP_PAGE } from "@/components/MvpDevelopment/content";
import { sectionPaddingX } from "@/lib/design";

const comparison = MVP_PAGE.comparison;

const POINTS = [
  "Tests your riskiest assumption with real users",
  "One core journey, essential features only",
  "Live in 6 to 12 weeks",
  "Budget tied to learning",
] as const;

/** Same layout + table treatment as Dedicated comparisons; MVP content only. */
export function MvpComparison() {
  const blockRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [mvpLabel, fullLabel] = comparison.columns;
  const stackedHeading = splitStackedTitle(comparison.title);

  useEffect(() => {
    const el = blockRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={blockRef}
      id="comparison"
      aria-labelledby="mvp-comparison-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
      >
        <div
          className={`grid items-start gap-8 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:gap-6 xl:gap-8 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <div className="min-w-0 self-start lg:max-w-lg xl:max-w-xl">
            <h2
              id="mvp-comparison-heading"
              className="font-sans text-[clamp(2.85rem,5.5vw,4.15rem)] font-bold uppercase leading-[0.95] tracking-[0.04em]"
            >
              {stackedHeading ? (
                <>
                  <span className="block text-[#0C1013] dark:text-white">
                    {stackedHeading.top}
                  </span>
                  <span className="block text-[#B0AEA8] dark:text-zinc-500">
                    {stackedHeading.bottom}
                  </span>
                </>
              ) : (
                <span className="text-[#0C1013] dark:text-white">
                  {comparison.title}
                </span>
              )}
            </h2>
            <p className="mt-5 font-sans text-lg leading-[1.65] tracking-[-0.01em] text-[#555] sm:text-xl dark:text-zinc-400">
              {comparison.description}
            </p>
            <ul className="mt-8 space-y-4">
              {POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3.5">
                  <span
                    aria-hidden
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#05FF85] font-sans text-lg font-bold leading-none text-[#0C1013]"
                  >
                    +
                  </span>
                  <span className="font-sans text-lg font-medium leading-snug tracking-[-0.01em] text-[#22211F] dark:text-zinc-200">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3 min-w-0 w-full self-start overflow-x-auto sm:mt-4 lg:mt-6">
            <div className="w-full overflow-hidden rounded-2xl border border-zinc-400/80 dark:border-white/30">
              <table className="w-full table-fixed border-collapse bg-transparent text-left">
                <colgroup>
                  <col className="w-[28%]" />
                  <col className="w-[36%]" />
                  <col className="w-[36%]" />
                </colgroup>
                <thead>
                  <tr>
                    <th
                      scope="col"
                      className="border-b border-r border-zinc-400/70 bg-white px-4 py-5 text-left font-sans text-lg font-black tracking-tight text-zinc-800 sm:px-5 sm:py-6 sm:text-xl dark:border-white/25 dark:bg-[#141414] dark:text-white"
                    >
                      <span className="sr-only">Feature</span>
                    </th>
                    <th
                      scope="col"
                      className="border-b border-r border-[#0C1013]/30 bg-[#05FF85] px-4 py-5 text-center font-sans text-lg font-black tracking-tight text-[#0C1013] sm:px-5 sm:py-6 sm:text-xl"
                    >
                      {mvpLabel}
                    </th>
                    <th
                      scope="col"
                      className="border-b border-zinc-400/70 bg-white px-4 py-5 text-center font-sans text-lg font-black tracking-tight text-zinc-800 sm:px-5 sm:py-6 sm:text-xl dark:border-white/25 dark:bg-[#141414] dark:text-white"
                    >
                      {fullLabel}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.rows.map((row, index) => {
                    const isLast = index === comparison.rows.length - 1;
                    const muteBorder = isLast
                      ? ""
                      : "border-b border-zinc-400/70 dark:border-white/25";
                    const greenBorder = isLast
                      ? "border-r border-[#0C1013]/30"
                      : "border-b border-r border-[#0C1013]/30";

                    return (
                      <tr key={row.label}>
                        <th
                          scope="row"
                          className={`border-r border-zinc-400/70 bg-white px-4 py-5 text-left font-sans text-base font-semibold text-zinc-800 sm:px-5 sm:py-6 sm:text-lg dark:border-white/25 dark:bg-[#141414] dark:text-white ${muteBorder}`}
                        >
                          {row.label}
                        </th>
                        <td
                          className={`bg-[#05FF85] px-4 py-5 text-center font-sans text-base font-medium leading-snug text-[#0C1013] sm:px-5 sm:py-6 ${greenBorder}`}
                        >
                          {row.mvp}
                        </td>
                        <td
                          className={`bg-white px-4 py-5 text-center font-sans text-base font-medium leading-snug text-zinc-600 sm:px-5 sm:py-6 dark:bg-[#141414] dark:text-zinc-400 ${muteBorder}`}
                        >
                          {row.full}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
