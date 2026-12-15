"use client";

import { useCallback, type RefObject } from "react";
import { useLenisOnePerScroll } from "@/components/SmoothScroll/useLenisOnePerScroll";
import { getScrollRoot } from "@/components/SmoothScroll/scroll-root";

type UseIndustryOnePerScrollArgs = {
  regionRef: RefObject<HTMLElement | null>;
  slideRefs: RefObject<(HTMLElement | null)[]>;
  count: number;
};

/**
 * Industries sticky stack — one gesture advances one slide.
 * Unit height = scrollport height so each slide lands flush (aligned).
 */
export function useIndustryOnePerScroll({
  regionRef,
  slideRefs,
  count,
}: UseIndustryOnePerScrollArgs) {
  const getUnitHeight = useCallback(() => {
    const root = getScrollRoot();
    if (root && root.clientHeight > 0) return root.clientHeight;
    const first = slideRefs.current?.[0];
    return first?.offsetHeight || window.innerHeight;
  }, [slideRefs]);

  useLenisOnePerScroll({
    regionRef,
    count,
    getUnitHeight,
  });
}
