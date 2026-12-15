import Link from "next/link";
import type { Ref } from "react";
import type { LegalSection } from "@/components/LegalPage/types";

type LegalArticleProps = {
  sections: readonly LegalSection[];
  /** Optional ref for measuring scroll height in the pinned reader. */
  contentRef?: Ref<HTMLDivElement>;
};

/** Shared numbered legal sections + contact strip. */
export function LegalArticle({ sections, contentRef }: LegalArticleProps) {
  return (
    <div ref={contentRef} className="min-w-0">
      <div className="flex flex-col gap-11 sm:gap-12">
        {sections.map((section, index) => (
          <div key={section.id} id={section.id} className="scroll-mt-28">
            <div className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-x-5">
              <span className="pt-1.5 font-sans text-sm font-semibold tracking-[0.14em] text-[#049B56] dark:text-[#05FF85] sm:pt-2 sm:text-base">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h2 className="font-sans text-[1.5rem] font-bold leading-tight tracking-[0.01em] text-[#0C1013] dark:text-white sm:text-3xl">
                  {section.title}
                </h2>
                <div className="mt-3.5 flex flex-col gap-3.5 border-l border-zinc-300/90 pl-3.5 dark:border-white/12 sm:mt-5 sm:gap-4 sm:pl-5">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 48)}
                      className="font-sans text-base leading-[1.7] tracking-[-0.01em] text-[#555555] dark:text-zinc-400 sm:text-xl sm:leading-[1.7]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center gap-4 border-t border-zinc-200/90 pt-8 pb-6 text-center dark:border-white/10 sm:mt-14 sm:flex-row sm:items-center sm:gap-5 sm:pl-16 sm:pb-8 sm:text-left md:pl-24">
        <p className="max-w-md font-sans text-base leading-[1.65] tracking-[-0.01em] text-[#757472] dark:text-zinc-400 sm:text-lg">
          Questions about this page? Reach out — we reply within one working
          day.
        </p>
        <Link
          href="/contact"
          className="cssbuttons-io inline-flex h-11 w-full max-w-[280px] shrink-0 items-center justify-center px-6 text-[14px] font-semibold sm:h-12 sm:w-auto sm:min-w-[140px] sm:text-[15px]"
        >
          <span>Contact Us</span>
        </Link>
      </div>
    </div>
  );
}
