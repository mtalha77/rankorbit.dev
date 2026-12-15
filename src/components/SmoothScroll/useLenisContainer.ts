"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { getScrollRoot } from "@/components/SmoothScroll/scroll-root";

/**
 * Scroll root for Framer Motion `useScroll({ container })`.
 * Lenis wrapper on desktop; native mobile scroll div otherwise.
 * Only returns the ref once `current` is set — Motion throws if the
 * ref object is passed while still empty ("not hydrated").
 */
export function useLenisContainer(): RefObject<HTMLElement> | undefined {
  const lenis = useLenis();
  const ref = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let raf = 0;
    let tries = 0;

    const sync = () => {
      const el =
        lenis?.rootElement instanceof HTMLElement
          ? lenis.rootElement
          : getScrollRoot();

      if (el instanceof HTMLElement) {
        ref.current = el;
        setReady(true);
        return;
      }

      ref.current = null;
      setReady(false);
      if (tries++ < 45) raf = requestAnimationFrame(sync);
    };

    sync();
    return () => cancelAnimationFrame(raf);
  }, [lenis]);

  return ready ? (ref as RefObject<HTMLElement>) : undefined;
}
