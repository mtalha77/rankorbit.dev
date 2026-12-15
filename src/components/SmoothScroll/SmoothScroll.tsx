"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { lenisOptions } from "@/lib/design/motion";

type SmoothScrollProps = {
  className?: string;
  children: React.ReactNode;
};

const COARSE_MQ = "(pointer: coarse)";

const SCROLL_CLASS =
  "min-h-0 overflow-x-clip overflow-y-auto overscroll-y-contain touch-pan-y";

/**
 * Desktop: Lenis smooth scroll.
 * Mobile (coarse pointer): native overflow scroll — no Lenis.
 */
export function SmoothScroll({ className, children }: SmoothScrollProps) {
  const [nativeMobile, setNativeMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia(COARSE_MQ).matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia(COARSE_MQ);
    const sync = () => setNativeMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const classes = [SCROLL_CLASS, className].filter(Boolean).join(" ");

  if (nativeMobile) {
    return (
      <div
        data-portfolio-scroll-root
        className={`${classes} scroll-auto`}
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {children}
      </div>
    );
  }

  return (
    <ReactLenis
      root={false}
      data-portfolio-scroll-root
      className={`${classes} scroll-auto`}
      options={lenisOptions}
    >
      {children}
    </ReactLenis>
  );
}
