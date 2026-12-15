"use client";

import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";
import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { easeOutExpo } from "@/lib/design/motion";

type Props = {
  pdfSrc: string;
  projectTitle: string;
};

function PdfPageView({ doc, pageNumber }: { doc: PDFDocumentProxy; pageNumber: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (width <= 0 || !canvasRef.current) return;
    const canvas = canvasRef.current;
    let cancelled = false;

    (async () => {
      const page = await doc.getPage(pageNumber);
      if (cancelled) return;
      const base = page.getViewport({ scale: 1 });
      const scale = width / base.width;
      const viewport = page.getViewport({ scale });
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx || cancelled) return;
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      await page.render({ canvas, canvasContext: ctx, viewport }).promise;
    })().catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [doc, pageNumber, width]);

  return (
    <div ref={wrapRef} className="w-full">
      <canvas ref={canvasRef} className="block h-auto w-full select-none" />
    </div>
  );
}

export function PdfCaseStudyReader({ pdfSrc, projectTitle }: Props) {
  const [phase, setPhase] = useState<"loading" | "ready" | "error">("loading");
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [activePage, setActivePage] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const articleRefs = useRef<(HTMLElement | null)[]>([]);

  const setArticleRef = useCallback((index: number, el: HTMLElement | null) => {
    articleRefs.current[index] = el;
  }, []);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: PDFDocumentLoadingTask | null = null;
    let loadedDoc: PDFDocumentProxy | null = null;
    const abortCtl = new AbortController();

    setPhase("loading");
    setDoc(null);
    setNumPages(0);
    setActivePage(1);
    articleRefs.current = [];

    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

        const url =
          typeof window !== "undefined" && pdfSrc.startsWith("/")
            ? new URL(pdfSrc, window.location.origin).toString()
            : pdfSrc;

        const res = await fetch(url, { signal: abortCtl.signal, credentials: "same-origin" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = await res.arrayBuffer();
        if (cancelled) return;

        loadingTask = pdfjs.getDocument({ data: new Uint8Array(buf) });
        const pdf = await loadingTask.promise;
        loadingTask = null;

        if (cancelled) {
          await pdf.destroy();
          return;
        }

        loadedDoc = pdf;
        setDoc(pdf);
        setNumPages(pdf.numPages);
        setPhase("ready");
      } catch (e) {
        loadingTask = null;
        if (cancelled || (e instanceof DOMException && e.name === "AbortError")) return;
        if (!cancelled) setPhase("error");
      }
    })();

    return () => {
      cancelled = true;
      abortCtl.abort();
      loadingTask?.destroy();
      if (loadedDoc) void loadedDoc.destroy().catch(() => {});
      loadedDoc = null;
    };
  }, [pdfSrc]);

  useEffect(() => {
    if (phase !== "ready" || numPages < 2) return;
    const root = scrollRef.current;
    if (!root) return;

    let cancelled = false;
    let observer: IntersectionObserver | null = null;

    const raf = requestAnimationFrame(() => {
      if (cancelled) return;
      observer = new IntersectionObserver(
        (entries) => {
          let bestPage = 1;
          let bestRatio = 0;
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const ratio = entry.intersectionRatio;
            if (ratio > bestRatio) {
              bestRatio = ratio;
              const p = (entry.target as HTMLElement).dataset.pdfPage;
              if (p) bestPage = Number.parseInt(p, 10);
            }
          }
          if (bestRatio > 0) setActivePage(bestPage);
        },
        {
          root,
          rootMargin: "-10% 0px -35% 0px",
          threshold: [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 1],
        },
      );

      for (const el of articleRefs.current) {
        if (el) observer.observe(el);
      }
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, [doc, numPages, phase]);

  if (phase === "error") {
    return (
      <div className="flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center gap-4 overflow-y-auto overscroll-y-contain px-6 py-12 text-center">
        <p className="max-w-sm font-sans text-sm leading-relaxed text-zinc-400">
          We couldn&apos;t load this case study in the reader. You can still open the original file.
        </p>
        <a
          href={pdfSrc}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-zinc-600 bg-zinc-900 px-4 py-2 font-sans text-sm text-white transition hover:border-zinc-500"
        >
          Open file
        </a>
      </div>
    );
  }

  if (phase === "loading" || !doc) {
    return (
      <div className="flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center gap-4 overflow-y-auto overscroll-y-contain px-6 py-16">
        <div
          className="h-9 w-9 animate-spin rounded-full border-2 border-zinc-600 border-t-purple-400"
          aria-hidden
        />
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-zinc-500">Loading case study</p>
        <span className="sr-only">Loading {projectTitle}</span>
      </div>
    );
  }

  return (
    <div
      ref={scrollRef}
      className="relative min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-y-contain [-webkit-overflow-scrolling:touch]"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.12),transparent_55%)]"
        aria-hidden
      />

      {numPages > 1 ? (
        <div className="sticky top-0 z-20 flex justify-center px-2 pt-3 pb-1">
          <div className="pointer-events-none rounded-full border border-zinc-700/90 bg-zinc-950/90 px-3 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-300 shadow-lg backdrop-blur-md sm:text-xs">
            Page {activePage} of {numPages}
          </div>
        </div>
      ) : null}

      <div className="relative mx-auto max-w-[min(100%,42rem)] space-y-8 px-4 pb-12 pt-2 sm:space-y-10 sm:px-8 sm:pb-14 sm:pt-3">
        {Array.from({ length: numPages }, (_, i) => (
          <article
            key={i + 1}
            ref={(el) => setArticleRef(i, el)}
            data-pdf-page={String(i + 1)}
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.38, ease: easeOutExpo }}
              className="overflow-hidden rounded-2xl border border-zinc-700/60 bg-zinc-100 shadow-[0_32px_64px_-24px_rgba(0,0,0,0.75)] ring-1 ring-white/[0.04]"
            >
              <div className="bg-white">
                <PdfPageView doc={doc} pageNumber={i + 1} />
              </div>
            </motion.div>
          </article>
        ))}
      </div>
    </div>
  );
}
