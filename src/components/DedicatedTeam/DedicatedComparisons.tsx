"use client";

import { useEffect, useRef, useState } from "react";
import { DEDICATED_COMPARISONS } from "@/components/DedicatedTeam/content";
import { sectionPaddingX } from "@/lib/design";

type ComparisonBlock =
  (typeof DEDICATED_COMPARISONS)[keyof typeof DEDICATED_COMPARISONS];

/** Fixed 3-row headings — white / grey / grey (avoids 4-line wrap). */
const TITLE_LINES: Record<
  string,
  readonly [string, string, string]
> = {
  "vs-staff-augmentation": ["Dedicated Team", "vs Staff", "Augmentation"],
  "vs-in-house": ["Dedicated Team", "vs In-House", "Team"],
};

/** Copy + comparison table. `tableFirst` puts the table on the left (desktop). */
function ComparisonTable({
  block,
  id,
  tableFirst = false,
}: {
  block: ComparisonBlock;
  id: string;
  tableFirst?: boolean;
}) {
  const blockRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [dedicatedLabel, otherLabel] = block.columns;
  const points: readonly string[] =
    "points" in block && Array.isArray(block.points)
      ? [...block.points]
      : block.rows.map((row) => row.dedicated);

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

  const titleLines = TITLE_LINES[id];

  const copy = (
    <div
      className={`min-w-0 w-full self-start ${
        tableFirst ? "lg:justify-self-stretch" : ""
      }`}
    >
      <h2
        id={`${id}-heading`}
        className="min-w-0 max-w-full font-sans text-[clamp(2.25rem,8.8vw,2.7rem)] font-bold uppercase leading-[0.95] tracking-[0.02em] sm:text-[clamp(2.85rem,5.5vw,4.15rem)] sm:tracking-[0.04em]"
      >
        {titleLines ? (
          id === "vs-in-house" ? (
            <>
              <span className="block text-[#0C1013] dark:text-white">
                {titleLines[0]}
              </span>
              {/* Mobile: 3 rows; lg+: merge muted lines into one */}
              <span className="block text-[#B0AEA8] dark:text-zinc-500 lg:hidden">
                {titleLines[1]}
              </span>
              <span className="block text-[#B0AEA8] dark:text-zinc-500 lg:hidden">
                {titleLines[2]}
              </span>
              <span className="hidden text-[#B0AEA8] dark:text-zinc-500 lg:block">
                {titleLines[1]} {titleLines[2]}
              </span>
            </>
          ) : (
            <>
              <span className="block text-[#0C1013] dark:text-white">
                {titleLines[0]}
              </span>
              <span className="block text-[#B0AEA8] dark:text-zinc-500">
                {titleLines[1]}
              </span>
              <span className="block text-[#B0AEA8] dark:text-zinc-500">
                {titleLines[2]}
              </span>
            </>
          )
        ) : (
          <span className="text-[#0C1013] dark:text-white">{block.title}</span>
        )}
      </h2>
      <p className="mt-5 font-sans text-lg leading-[1.65] tracking-[-0.01em] text-[#555] sm:text-xl dark:text-zinc-400">
        {block.description}
      </p>
      <ul className="mt-8 space-y-4">
        {points.map((point) => (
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
  );

  const table = (
    <div className="mt-3 min-w-0 w-full self-start overflow-x-auto sm:mt-4 lg:mt-0">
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
                {dedicatedLabel}
              </th>
              <th
                scope="col"
                className="border-b border-zinc-400/70 bg-white px-4 py-5 text-center font-sans text-lg font-black tracking-tight text-zinc-800 sm:px-5 sm:py-6 sm:text-xl dark:border-white/25 dark:bg-[#141414] dark:text-white"
              >
                {otherLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, index) => {
              const isLast = index === block.rows.length - 1;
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
                    {row.dedicated}
                  </td>
                  <td
                    className={`bg-white px-4 py-5 text-center font-sans text-base font-medium leading-snug text-zinc-600 sm:px-5 sm:py-6 dark:bg-[#141414] dark:text-zinc-400 ${muteBorder}`}
                  >
                    {row.other}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div ref={blockRef} id={id} className="relative scroll-mt-28">
      <div
        className={`grid items-start gap-8 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 lg:grid-cols-2 lg:gap-10 xl:gap-12 ${
          inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {tableFirst ? (
          <>
            {/* Mobile: copy then table; desktop (lg+): table first */}
            <div className="order-2 min-w-0 lg:order-1">{table}</div>
            <div className="order-1 min-w-0 lg:order-2">{copy}</div>
          </>
        ) : (
          <>
            {copy}
            {table}
          </>
        )}
      </div>
    </div>
  );
}

export function DedicatedComparisons() {
  return (
    <section
      aria-label="Dedicated team comparisons"
      className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] py-16 dark:bg-[#0a0a0a] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-28 md:gap-36 ${sectionPaddingX.portfolio}`}
      >
        <ComparisonTable
          block={DEDICATED_COMPARISONS.staffAugmentation}
          id="vs-staff-augmentation"
        />
        <ComparisonTable
          block={DEDICATED_COMPARISONS.inHouse}
          id="vs-in-house"
          tableFirst
        />
      </div>
    </section>
  );
}
