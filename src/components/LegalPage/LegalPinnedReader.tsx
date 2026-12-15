"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { LegalArticle } from "@/components/LegalPage/LegalArticle";
import { LegalToc } from "@/components/LegalPage/LegalToc";
import type { LegalSection } from "@/components/LegalPage/types";
import { scrollRootTo } from "@/components/SmoothScroll/scroll-root";
import { useLenisContainer } from "@/components/SmoothScroll/useLenisContainer";
import { sectionPaddingX } from "@/lib/design";

type LegalPinnedReaderProps = {
  sections: readonly LegalSection[];
};

function sectionTopInContent(el: HTMLElement, content: HTMLElement) {
  return (
    el.getBoundingClientRect().top - content.getBoundingClientRect().top
  );
}

/**
 * Desktop: pin the TOC + reader viewport; scroll drives content upward.
 * Active TOC item = section that contains the vertical mid of the panel.
 */
export function LegalPinnedReader({ sections }: LegalPinnedReaderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  const overflowRef = useRef(0);
  const container = useLenisContainer();
  const [overflow, setOverflow] = useState(0);
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    overflowRef.current = overflow;
  }, [overflow]);

  useEffect(() => {
    const measure = () => {
      const panel = panelRef.current;
      const content = contentRef.current;
      if (!panel || !content) return;
      const next = Math.max(0, content.scrollHeight - panel.clientHeight);
      setOverflow(next);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (panelRef.current) ro.observe(panelRef.current);
    if (contentRef.current) ro.observe(contentRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [sections]);

  // Keep page scroll driving the pin — don't let the TOC column eat the wheel.
  useEffect(() => {
    const aside = asideRef.current;
    if (!aside) return;

    const onWheel = (event: WheelEvent) => {
      // Always forward wheel to page scroll so the TOC list doesn't drift
      // out of sync with the pinned reader (common Terms issue).
      event.preventDefault();
      const root = container?.current;
      if (root) {
        root.scrollTop += event.deltaY;
      } else {
        window.scrollBy({ top: event.deltaY });
      }
    };

    aside.addEventListener("wheel", onWheel, { passive: false });
    return () => aside.removeEventListener("wheel", onWheel);
  }, [container]);

  const syncActive = useCallback(
    (progress: number) => {
      const panel = panelRef.current;
      const content = contentRef.current;
      if (!panel || !content || sections.length === 0) return;

      const maxScroll = overflowRef.current;
      const scrollOffset = progress * maxScroll;
      const firstId = sections[0]!.id;
      const lastId = sections[sections.length - 1]!.id;

      // Sweep 0 → content height so short trailing sections (Terms) still activate.
      const probe =
        maxScroll > 0
          ? (scrollOffset / maxScroll) * content.scrollHeight
          : 0;

      if (probe <= 1 || progress <= 0.001) {
        setActiveId((prev) => (prev === firstId ? prev : firstId));
        return;
      }
      if (progress >= 0.999 || scrollOffset >= maxScroll - 2) {
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      let next = firstId;
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i]!;
        const el = document.getElementById(section.id);
        if (!el) continue;
        const top = sectionTopInContent(el, content);
        const bottom =
          i === sections.length - 1
            ? Number.POSITIVE_INFINITY
            : top + el.offsetHeight;
        if (probe >= top && probe < bottom) {
          next = section.id;
          break;
        }
        if (probe >= top) next = section.id;
      }

      setActiveId((prev) => (prev === next ? prev : next));
    },
    [sections],
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const track = trackRef.current;
      const content = contentRef.current;
      const root = container?.current;
      const el = document.getElementById(sectionId);
      if (!track || !content || !el) return;

      const maxScroll = overflowRef.current;
      if (maxScroll <= 0) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveId(sectionId);
        return;
      }

      const top = sectionTopInContent(el, content);
      const progress = Math.min(
        1,
        Math.max(0, top / Math.max(1, content.scrollHeight)),
      );

      if (!root) {
        const trackTop =
          track.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: trackTop + progress * maxScroll,
          behavior: "smooth",
        });
      } else {
        const trackTop =
          track.getBoundingClientRect().top -
          root.getBoundingClientRect().top +
          root.scrollTop;
        scrollRootTo(trackTop + progress * maxScroll, "smooth");
      }

      setActiveId(sectionId);
    },
    [container],
  );

  const { scrollYProgress } = useScroll({
    target: trackRef,
    container,
    offset: ["start start", "end end"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -overflow]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    syncActive(v);
  });

  useEffect(() => {
    syncActive(scrollYProgress.get());
  }, [overflow, scrollYProgress, syncActive]);

  return (
    <div
      ref={trackRef}
      className="relative hidden w-full bg-[#F7F6F2] dark:bg-[#0a0a0a] lg:block"
      style={{ height: `calc(100dvh + ${overflow}px)` }}
    >
      <div className="sticky top-0 z-10 flex h-dvh flex-col overflow-hidden bg-[#F7F6F2] pt-24 dark:bg-[#0a0a0a]">
        <div
          className={`mx-auto grid h-full min-h-0 w-full max-w-[100rem] grid-cols-[15rem_minmax(0,1fr)] gap-10 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-12 ${sectionPaddingX.portfolio}`}
        >
          <aside
            ref={asideRef}
            className="flex min-h-0 flex-col overflow-y-auto overscroll-contain border-r border-zinc-200/80 pr-5 pb-10 dark:border-white/10 xl:pr-7"
          >
            <LegalToc
              sections={sections}
              activeId={activeId}
              onSelect={scrollToSection}
            />
          </aside>

          <div ref={panelRef} className="relative min-h-0 overflow-hidden pb-10">
            <motion.div style={{ y }} className="will-change-transform">
              <div className="max-w-[52rem] pl-10 xl:max-w-[56rem] xl:pl-12">
                <LegalArticle sections={sections} contentRef={contentRef} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
