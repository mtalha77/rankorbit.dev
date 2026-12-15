"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { getScrollRoot } from "@/components/SmoothScroll/scroll-root";

type UseLazyInViewOptions = {
  /** How early to activate before entering the viewport. */
  rootMargin?: string;
  threshold?: number;
  /** Once true, stay true (don't unload when leaving view). */
  once?: boolean;
};

/**
 * True when `ref` intersects the Lenis scroll root (or viewport).
 * Used to defer mounting heavy media until near the screen.
 */
export function useLazyInView<T extends Element>(
  options: UseLazyInViewOptions = {},
): { ref: RefObject<T | null>; inView: boolean } {
  const {
    rootMargin = "200px 0px",
    threshold = 0.01,
    once = true,
  } = options;

  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const el = ref.current;
    if (!el || (once && inView)) return;

    const root =
      lenis?.rootElement instanceof HTMLElement
        ? lenis.rootElement
        : getScrollRoot();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
          return;
        }
        if (!once) setInView(false);
      },
      { root, rootMargin, threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [lenis, rootMargin, threshold, once, inView]);

  return { ref, inView };
}
