"use client";

import { useEffect, useRef } from "react";
import type { LegalSection } from "@/components/LegalPage/types";

type LegalTocProps = {
  sections: readonly LegalSection[];
  /** Controlled active section — parent owns tracking. */
  activeId: string;
  /** Desktop pinned reader: jump the page scroll to a section. */
  onSelect?: (sectionId: string) => void;
};

/** Sticky on-page nav — highlights the active section from the reader. */
export function LegalToc({ sections, activeId, onSelect }: LegalTocProps) {
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const el = itemRefs.current[activeId];
    if (!el) return;
    el.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [activeId]);

  return (
    <nav aria-label="On this page" className="flex h-full min-h-0 flex-col">
      <p className="sticky top-0 z-[1] mb-3 bg-[#F7F6F2] pb-1 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-[#94928E] dark:bg-[#0a0a0a] dark:text-zinc-500">
        On this page
      </p>
      <ul className="flex flex-col pb-2">
        {sections.map((section) => {
          const active = section.id === activeId;
          return (
            <li key={section.id}>
              <a
                ref={(node) => {
                  itemRefs.current[section.id] = node;
                }}
                href={`#${section.id}`}
                onClick={(event) => {
                  if (!onSelect) return;
                  event.preventDefault();
                  onSelect(section.id);
                }}
                className={`block border-l py-2 pl-3.5 font-sans text-[0.95rem] leading-snug tracking-[-0.01em] transition-colors xl:text-base ${
                  active
                    ? "border-[#05FF85] font-medium text-[#0C1013] dark:text-white"
                    : "border-zinc-200/90 text-[#757472] hover:border-zinc-400 hover:text-[#0C1013] dark:border-white/10 dark:text-zinc-500 dark:hover:border-white/30 dark:hover:text-zinc-200"
                }`}
              >
                {section.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
