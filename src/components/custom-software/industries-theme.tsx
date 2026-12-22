"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useLayoutEffect, useState } from "react";

/** /industries keeps its own theme choice: light unless the visitor picks dark on this page. */
export const INDUSTRIES_THEME_KEY = "industries-theme";

type Mode = "light" | "dark";

function readMode(): Mode {
  try {
    return window.localStorage.getItem(INDUSTRIES_THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function applyMode(mode: Mode) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(mode);
  root.style.colorScheme = mode;
}

/** Runs before paint on a full page load so the page never flashes the wrong theme. */
export const industriesThemeScript = `(function(){try{var m=localStorage.getItem("${INDUSTRIES_THEME_KEY}")==="dark"?"dark":"light";var r=document.documentElement;r.classList.remove("light","dark");r.classList.add(m);r.style.colorScheme=m}catch(e){}})()`;

/** Applies the page theme on client navigation and hands the site theme back on leaving. */
export function IndustriesThemeBoot() {
  useLayoutEffect(() => {
    applyMode(readMode());
    // The site-wide theme provider re-applies its own class after mount; keep this page's choice.
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      const want = readMode();
      if (!root.classList.contains(want)) applyMode(want);
    });
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => {
      observer.disconnect();
      let site: Mode = "dark";
      try {
        site = window.localStorage.getItem("theme") === "light" ? "light" : "dark";
      } catch {}
      applyMode(site);
    };
  }, []);
  return null;
}

export function IndustriesThemeToggle() {
  const [mode, setMode] = useState<Mode | null>(null);

  useEffect(() => {
    const sync = () => setMode(readMode());
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  if (!mode) return <span className="inline-flex size-9 shrink-0" aria-hidden />;

  const next: Mode = mode === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => {
        try {
          window.localStorage.setItem(INDUSTRIES_THEME_KEY, next);
        } catch {}
        applyMode(next);
        setMode(next);
      }}
      aria-label={`Switch to ${next} theme`}
      className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#0C1013] transition hover:opacity-70"
    >
      {mode === "dark" ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
    </button>
  );
}
