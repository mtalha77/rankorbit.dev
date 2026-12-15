"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  PRELOADER_MAX_MS,
  PRELOADER_MIN_MS,
  waitForHomepageReady,
} from "@/components/Preloader/homepage-assets";
import "./Preloader.css";

const STORAGE_KEY = "alux_preloader_seen_once";
const DRAW_FINISH_POINT = 0.88;
const DEFAULT_LOGO_LENGTH = 1600;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function setBodyLock(locked: boolean) {
  document.documentElement.classList.toggle("alux-loader-lock", locked);
  document.body.classList.toggle("alux-loader-lock", locked);
}

function clearPreloaderActive() {
  document.documentElement.classList.remove("alux-preloader-active");
}

function shouldRunPreloader(homeOnly: boolean, pathname: string) {
  if (homeOnly && pathname !== "/") return false;
  try {
    return localStorage.getItem(STORAGE_KEY) !== "yes";
  } catch {
    return true;
  }
}

function markPreloaderSeen() {
  try {
    localStorage.setItem(STORAGE_KEY, "yes");
  } catch {
    /* ignore */
  }
  document.documentElement.classList.add("alux-preloader-seen");
}

type PreloaderProps = {
  homeOnly?: boolean;
};

/**
 * First-visit loading screen.
 * Stays up and holds under 100% until the homepage is fully loaded.
 */
export function Preloader({ homeOnly = true }: PreloaderProps) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(
    () => !(homeOnly && pathname !== "/"),
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const logoTextRef = useRef<SVGTextElement>(null);

  const logoLengthRef = useRef(DEFAULT_LOGO_LENGTH);
  const rafRef = useRef(0);
  const finishedRef = useRef(false);
  const timeoutsRef = useRef<number[]>([]);
  const startedRef = useRef(false);
  const assetRatioRef = useRef(0);
  const assetsDoneRef = useRef(false);

  useLayoutEffect(() => {
    cancelAnimationFrame(rafRef.current);
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];

    const onHome = !homeOnly || pathname === "/";

    if (!onHome) {
      setVisible(false);
      clearPreloaderActive();
      setBodyLock(false);
      return;
    }

    if (
      document.documentElement.classList.contains("alux-preloader-seen") ||
      !shouldRunPreloader(homeOnly, pathname)
    ) {
      setVisible(false);
      clearPreloaderActive();
      setBodyLock(false);
      return;
    }

    if (!document.documentElement.classList.contains("alux-preloader-active")) {
      document.documentElement.classList.add(
        "alux-loader-lock",
        "alux-preloader-active",
      );
    }
    setBodyLock(true);
    setVisible(true);

    if (startedRef.current) return;
    startedRef.current = true;

    const loaderEl = rootRef.current;
    const percentEl = percentRef.current;
    const barEl = barRef.current;
    const logoText = logoTextRef.current;
    if (!loaderEl) return;

    finishedRef.current = false;
    assetsDoneRef.current = false;
    assetRatioRef.current = 0;
    const startTime = performance.now();
    const abort = new AbortController();

    function prepareLogoDraw() {
      if (!logoText) return;
      try {
        logoLengthRef.current = logoText.getComputedTextLength();
      } catch {
        logoLengthRef.current = DEFAULT_LOGO_LENGTH;
      }
      const len = logoLengthRef.current;
      logoText.style.strokeDasharray = String(len);
      logoText.style.strokeDashoffset = String(len);
    }

    function updateLogoDraw(progress: number) {
      if (!logoText) return;
      let drawProgress = progress / DRAW_FINISH_POINT;
      if (drawProgress > 1) drawProgress = 1;
      drawProgress = easeInOutCubic(drawProgress);
      const offset =
        logoLengthRef.current - logoLengthRef.current * drawProgress;
      logoText.style.strokeDashoffset = String(offset);
    }

    function updateProgress(value: number) {
      const cleanValue = Math.max(10, Math.min(100, value));
      if (percentEl) percentEl.textContent = `${Math.round(cleanValue)}%`;
      if (barEl) barEl.style.width = `${cleanValue}%`;
    }

    function finishLoader() {
      const el = rootRef.current;
      if (!el || finishedRef.current) return;
      finishedRef.current = true;
      abort.abort();

      updateProgress(100);
      updateLogoDraw(1);
      el.classList.add("alux-complete");
      markPreloaderSeen();

      const t1 = window.setTimeout(() => {
        el.classList.add("alux-loaded");
        setBodyLock(false);
        clearPreloaderActive();

        const t2 = window.setTimeout(() => {
          el.classList.add("alux-hide");

          const t3 = window.setTimeout(() => {
            setVisible(false);
          }, 280);
          timeoutsRef.current.push(t3);
        }, 620);
        timeoutsRef.current.push(t2);
      }, 280);
      timeoutsRef.current.push(t1);
    }

    function animateLoader(now: number) {
      if (finishedRef.current) return;

      const elapsed = now - startTime;
      const minRatio = Math.min(1, elapsed / PRELOADER_MIN_MS);
      const assetRatio = assetRatioRef.current;

      // Hold under ~92% until the site is fully loaded (or max wait).
      const blended = Math.min(
        0.92,
        Math.max(assetRatio * 0.92, minRatio * 0.35),
      );
      const eased = easeOutCubic(blended);
      updateProgress(10 + eased * 90);
      updateLogoDraw(blended);

      const minElapsed = elapsed >= PRELOADER_MIN_MS;
      const timedOut = elapsed >= PRELOADER_MAX_MS;
      if ((assetsDoneRef.current && minElapsed) || timedOut) {
        finishLoader();
        return;
      }

      rafRef.current = requestAnimationFrame(animateLoader);
    }

    prepareLogoDraw();
    updateProgress(10);
    rafRef.current = requestAnimationFrame(animateLoader);

    void waitForHomepageReady({
      signal: abort.signal,
      onProgress: (ratio) => {
        assetRatioRef.current = ratio;
      },
    }).finally(() => {
      assetsDoneRef.current = true;
      assetRatioRef.current = 1;
    });

    return () => {
      abort.abort();
      cancelAnimationFrame(rafRef.current);
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };
  }, [pathname, homeOnly]);

  if (!visible) return null;

  return (
    <div id="alux-preloader" ref={rootRef} suppressHydrationWarning>
      <div className="alux-panel alux-panel-left" />
      <div className="alux-panel alux-panel-right" />

      <div className="alux-preloader-content">
        <div className="alux-loader-top">
          <div className="alux-loader-small">LOADING</div>
          <div className="alux-loader-small">Elevating your vision</div>
        </div>

        <div className="alux-logo-wrap">
          <svg
            className="alux-logo-svg"
            viewBox="0 0 1200 260"
            role="img"
            aria-label="Rankorbit.dev"
          >
            <text
              ref={logoTextRef}
              className="alux-logo-text"
              x="50%"
              y="52%"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              <tspan>Rankorbit.</tspan>
              <tspan className="alux-logo-dev">dev</tspan>
            </text>
          </svg>
        </div>

        <div className="alux-loader-bottom">
          <div>
            <div className="alux-loader-line">
              <div ref={barRef} className="alux-loader-progress" />
            </div>
            <div className="alux-loader-meta">
              <span>Build faster</span>
              <span>Convert more</span>
            </div>
          </div>
          <div ref={percentRef} className="alux-loader-percent">
            10%
          </div>
        </div>
      </div>
    </div>
  );
}
