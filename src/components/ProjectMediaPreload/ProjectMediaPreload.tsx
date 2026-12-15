"use client";

import { useEffect } from "react";

import { PROJECT_HERO_SRCS, PROJECT_PDF_SRCS } from "@/lib/projects";

const MARKER = "data-rankorbit-project-hero-preload";

function toAbsolutePath(path: string) {
  if (typeof window === "undefined") return path;
  return path.startsWith("/") ? new URL(path, window.location.origin).toString() : path;
}

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      img.decode?.().then(() => resolve()).catch(() => resolve());
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function ProjectMediaPreload() {
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.querySelector(`[${MARKER}]`)) return;

    for (const src of PROJECT_HERO_SRCS) {
      const href = toAbsolutePath(src);
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.href = href;
      link.setAttribute(MARKER, "true");
      document.head.appendChild(link);
    }

    const heroUrls = PROJECT_HERO_SRCS.map((s) => toAbsolutePath(s));
    void Promise.all(heroUrls.map(preloadImage));

    const warmPdfCache = () => {
      for (const pdf of PROJECT_PDF_SRCS) {
        const url = toAbsolutePath(pdf);
        void fetch(url, { method: "GET", credentials: "same-origin", cache: "force-cache" }).catch(
          () => {},
        );
      }
    };

    let cancelIdle: (() => void) | undefined;
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(warmPdfCache, { timeout: 3000 });
      cancelIdle = () => window.cancelIdleCallback(id);
    } else {
      const id = window.setTimeout(warmPdfCache, 400);
      cancelIdle = () => clearTimeout(id);
    }

    return () => {
      cancelIdle?.();
    };
  }, []);

  return null;
}
