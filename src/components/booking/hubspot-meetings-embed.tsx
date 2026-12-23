"use client";

import { useTheme } from "next-themes";
import { useEffect, useId, useRef, useState } from "react";

const SCRIPT_SRC =
  "https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js";

/** MacBook 13" (incl. More Space) — same band used by book layout CSS. */
const MACBOOK_13_MQ =
  "(min-width: 1024px) and (max-width: 1680px) and (max-height: 1050px)";

export function HubSpotMeetingsEmbed({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reactId = useId().replace(/:/g, "");
  const containerId = `hs-meetings-${reactId}`;
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMacbook13, setIsMacbook13] = useState(false);
  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia(MACBOOK_13_MQ);
    const sync = () => setIsMacbook13(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    // Phone + large desktop: HubSpot MeetingsEmbed script.
    // MacBook 13": skip — native iframe (proven on other book pages).
    if (!src || !mounted || isMacbook13) return;
    const container = containerRef.current;
    if (!container) return;

    container.replaceChildren();
    container.setAttribute("data-src", src);

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SCRIPT_SRC}"]`,
    );
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.type = "text/javascript";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, [src, mounted, isMacbook13]);

  // Theme only for script-injected iframe — never set height (breaks clicks).
  useEffect(() => {
    if (!src || !mounted || isMacbook13) return;
    const container = containerRef.current;
    if (!container) return;

    const applyTheme = () => {
      const iframe = container.querySelector("iframe");
      if (!iframe) return;
      iframe.style.width = "100%";
      iframe.style.border = "0";
      iframe.style.display = "block";
      iframe.style.filter = "";
      iframe.style.backgroundColor = isDark ? "#0a0a0a" : "#ffffff";
    };

    applyTheme();
    const mo = new MutationObserver(applyTheme);
    mo.observe(container, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [isDark, src, mounted, isMacbook13]);

  if (!src) {
    return (
      <div className="flex h-full min-h-[12rem] items-center justify-center px-6 text-[#555555] dark:text-zinc-400">
        Scheduler is not configured.
      </div>
    );
  }

  // MacBook 13" only: plain iframe (same pattern as scope/hire book pages).
  if (mounted && isMacbook13) {
    return (
      <iframe
        src={src}
        title="Meet with Rank Orbit Dev"
        className={[
          "h-[760px] w-full rounded-xl border-0",
          isDark ? "bg-[#0a0a0a]" : "bg-white",
          className || "",
        ].join(" ")}
        style={{ pointerEvents: "auto", transform: "none", filter: "none" }}
      />
    );
  }

  return (
    <div
      id={containerId}
      ref={containerRef}
      data-src={src}
      className={[
        "meetings-iframe-container min-h-[560px] w-full rounded-xl [&_iframe]:w-full",
        isDark ? "bg-[#0a0a0a]" : "bg-white",
        className || "",
      ].join(" ")}
    />
  );
}
