"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { startTransition, useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { PdfCaseStudyReader } from "./PdfCaseStudyReader";

type Props = {
  heroSrc: string;
  pdfSrc: string;
  projectTitle: string;
};

export function ProjectHeroPdfModal({ heroSrc, pdfSrc, projectTitle }: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const prefetchedPdf = useRef(false);
  const dialogId = useId();
  const titleId = useId();

  const prefetchPdf = useCallback(() => {
    if (prefetchedPdf.current || typeof window === "undefined") return;
    prefetchedPdf.current = true;
    const url = pdfSrc.startsWith("/") ? new URL(pdfSrc, window.location.origin).toString() : pdfSrc;
    void fetch(url, { method: "GET", credentials: "same-origin", cache: "force-cache" }).catch(() => {});
  }, [pdfSrc]);

  const openModal = useCallback(() => {
    startTransition(() => setOpen(true));
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    prefetchedPdf.current = false;
  }, [pdfSrc]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ring-1 ring-black/40">
        <button
          type="button"
          onClick={openModal}
          onPointerEnter={prefetchPdf}
          className="group relative block aspect-[4/3] w-full min-h-0 cursor-pointer overflow-hidden bg-zinc-950 p-0 text-left leading-none transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a] sm:aspect-video"
          aria-label={`Open ${projectTitle} case study`}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={dialogId}
        >
          <Image
            src={heroSrc}
            alt={`${projectTitle} case study cover`}
            fill
            unoptimized
            className="object-cover object-top [transform:translateZ(0)] scale-[1.012] transition-opacity duration-200 group-hover:opacity-90 group-active:opacity-80"
            sizes="(max-width: 1024px) 100vw, (max-width: 1536px) calc(100vw - 380px), 1200px"
            priority
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3 pb-2.5 pt-9 sm:px-4 sm:pb-3 sm:pt-11"
            aria-hidden
          >
            <span className="rounded-md border border-zinc-500/70 bg-zinc-950/90 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-wide text-zinc-100 shadow-md backdrop-blur-sm sm:text-[11px]">
              Case study
            </span>
          </div>
        </button>
      </div>

      {mounted && open
        ? createPortal(
            <motion.div
              className="fixed inset-0 z-[200] flex min-h-0 items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-5"
              role="presentation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setOpen(false)}
            >
              <motion.div
                id={dialogId}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                initial={{ opacity: 0, scale: 0.965, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-[min(92vh,900px,calc(100dvh-1.5rem))] min-h-0 w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-700/80 bg-zinc-950 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_40px_100px_-20px_rgba(0,0,0,0.85)] ring-1 ring-purple-500/10"
                onClick={(e) => e.stopPropagation()}
              >
                <header className="flex shrink-0 items-center justify-between gap-3 border-b border-zinc-800/90 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 px-4 py-3 sm:px-5 sm:py-3.5">
                  <div className="min-w-0">
                    <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-purple-300/90">Case study</p>
                    <h2 id={titleId} className="truncate font-sans text-base font-semibold tracking-tight text-white sm:text-lg">
                      {projectTitle}
                    </h2>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <a
                      href={pdfSrc}
                      download
                      className="rounded-lg border border-zinc-700/90 bg-zinc-900/80 px-2.5 py-2 font-sans text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-white sm:px-3 sm:text-sm"
                    >
                      Download
                    </a>
                    <a
                      href={pdfSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-zinc-700/90 bg-zinc-900/80 px-3 py-2 font-sans text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-white sm:text-sm"
                    >
                      Original
                    </a>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="rounded-lg border border-zinc-600 bg-zinc-100 px-3 py-2 font-sans text-xs font-medium text-zinc-900 transition hover:bg-white sm:text-sm"
                    >
                      Close
                    </button>
                  </div>
                </header>
                <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
                  <PdfCaseStudyReader pdfSrc={pdfSrc} projectTitle={projectTitle} />
                </div>
              </motion.div>
            </motion.div>,
            document.body,
          )
        : null}
    </>
  );
}
