"use client";

import { useEffect, useState } from "react";

type ProjectHeroWithPdfProps = {
  heroSrc: string;
  /** No PDF: the hero shows as a plain image. */
  pdfSrc: string | null;
  projectTitle: string;
  /** Extra classes on the outer wrapper (e.g. alignment). */
  className?: string;
};

/** Hero hugs image intrinsic size (same idea as project cards on /projects); click opens PDF modal. */
export function ProjectHeroWithPdf({ heroSrc, pdfSrc, projectTitle, className = "" }: ProjectHeroWithPdfProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!pdfSrc) {
    return (
      <div className={["relative mx-auto w-fit max-w-full", className].filter(Boolean).join(" ")}>
        <div className="relative block max-w-full overflow-hidden rounded-2xl bg-zinc-100 ring-1 ring-zinc-300 dark:bg-zinc-950 dark:ring-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroSrc}
            alt={`${projectTitle} product screens`}
            width={1600}
            height={900}
            className="block h-auto max-h-[min(44vh,320px)] w-auto max-w-full object-contain sm:max-h-[min(48vh,380px)] lg:max-h-[min(calc(100dvh-12rem),440px)] xl:max-h-[min(calc(100dvh-12rem),480px)]"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/25 bg-black/45 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-md sm:bottom-4 sm:left-4 sm:text-xs">
            Case study below
          </span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={["relative mx-auto w-fit max-w-full", className].filter(Boolean).join(" ")}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative block max-w-full overflow-hidden rounded-2xl bg-zinc-100 text-left ring-1 ring-zinc-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-100 dark:bg-zinc-950 dark:ring-white/10 dark:focus-visible:ring-offset-[#0a0a0a]"
          aria-label={`Open case study PDF for ${projectTitle}`}
        >
          {/* Intrinsic-size hero: frame matches image (no huge letterboxed block). */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroSrc}
            alt={`${projectTitle} case study cover`}
            width={1920}
            height={1080}
            className="block h-auto max-h-[min(44vh,320px)] w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02] sm:max-h-[min(48vh,380px)] lg:max-h-[min(calc(100dvh-12rem),440px)] xl:max-h-[min(calc(100dvh-12rem),480px)]"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <span
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden
          />
          <span className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-4">
            <span className="font-sans text-xs font-semibold uppercase tracking-widest text-white/95 drop-shadow sm:text-sm">
              Case study
            </span>
            <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-wide text-white backdrop-blur-md transition group-hover:border-white/40 group-hover:bg-white/18 sm:px-3 sm:text-xs">
              Open PDF
            </span>
          </span>
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[200] flex items-end justify-center p-0 sm:items-center sm:p-5" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            aria-label="Close PDF viewer"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pdf-reader-title"
            className="relative z-[1] flex h-[min(92dvh,900px)] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-zinc-700/80 bg-zinc-950 shadow-[0_-12px_60px_-12px_rgba(0,0,0,0.75)] sm:rounded-2xl sm:shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)]"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-zinc-800/90 bg-zinc-900/95 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p id="pdf-reader-title" className="truncate font-sans text-sm font-semibold text-white sm:text-base">
                  {projectTitle}
                </p>
                <p className="font-sans text-[11px] text-zinc-500 sm:text-xs">Case study · PDF</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={pdfSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-zinc-600 bg-zinc-800/90 px-2.5 py-1.5 font-sans text-[11px] font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800 hover:text-white sm:px-3 sm:text-xs"
                >
                  New tab
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-zinc-600 bg-zinc-800 px-2.5 py-1.5 font-sans text-[11px] font-medium text-white transition hover:bg-zinc-700 sm:px-3 sm:text-xs"
                >
                  Close
                </button>
              </div>
            </header>
            <div className="relative min-h-0 flex-1 bg-zinc-900">
              <iframe
                title={`${projectTitle} — case study`}
                src={`${pdfSrc}#view=FitH`}
                className="absolute inset-0 h-full w-full border-0 bg-zinc-900"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
