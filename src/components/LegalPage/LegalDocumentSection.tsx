"use client";

import { useEffect, useState } from "react";
import { LegalArticle } from "@/components/LegalPage/LegalArticle";
import { LegalPinnedReader } from "@/components/LegalPage/LegalPinnedReader";
import type { LegalDocument } from "@/components/LegalPage/types";
import { sectionPaddingX } from "@/lib/design";

type LegalDocumentSectionProps = {
  document: LegalDocument;
};

/**
 * Highlights + document body.
 * Desktop (lg+): pinned reader until all sections scroll through.
 * Mobile: normal page scroll (no duplicate section ids).
 */
export function LegalDocumentSection({ document }: LegalDocumentSectionProps) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <>
      <section
        aria-label={document.title}
        className="relative w-full max-w-[100vw] overflow-hidden bg-[#F7F6F2] pt-7 pb-12 dark:bg-[#0a0a0a] sm:pt-8 sm:pb-14 lg:pb-10"
      >
        <div
          className={`mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
        >
          {document.highlights.length > 0 ? (
            <div
              aria-label="Key points"
              className="mb-10 border-b border-zinc-200/90 pb-8 dark:border-white/10 sm:mb-12 sm:pb-10 lg:mb-0 lg:border-b-0 lg:pb-0"
            >
              <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#94928E] dark:text-zinc-500">
                At a glance
              </p>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:gap-x-10">
                {document.highlights.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-2.5 border-t border-zinc-200/90 pt-3 dark:border-white/10 sm:border-t-0 sm:pt-0"
                  >
                    <span
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#05FF85]"
                      aria-hidden
                    />
                    <span className="font-sans text-lg leading-snug tracking-[-0.01em] text-[#0C1013] dark:text-zinc-200">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {!isDesktop ? (
            <div className="mt-10">
              <nav aria-label="On this page" className="mb-10">
                <p className="mb-3.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#94928E] dark:text-zinc-500 sm:text-sm sm:tracking-[0.16em]">
                  On this page
                </p>
                <ul className="flex flex-wrap gap-2">
                  {document.sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="inline-flex items-center gap-2 rounded-full border border-zinc-300/80 bg-white px-3.5 py-2 font-sans text-sm tracking-[-0.01em] text-[#0C1013] transition-colors hover:border-[#049B56]/45 hover:text-[#049B56] dark:border-white/15 dark:bg-[#141414] dark:text-zinc-200 dark:hover:border-[#05FF85]/45 dark:hover:text-[#05FF85] sm:text-base"
                      >
                        <span className="font-sans text-[0.7rem] font-semibold tracking-[0.12em] text-[#049B56] dark:text-[#05FF85]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="max-w-[48rem] sm:pl-6 md:pl-8">
                <LegalArticle sections={document.sections} />
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {isDesktop ? (
        <LegalPinnedReader sections={document.sections} />
      ) : null}
    </>
  );
}
