"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef, type RefObject } from "react";
import { getScrollRoot } from "@/components/SmoothScroll/scroll-root";
import { durations, lenisOptions } from "@/lib/design/motion";

const WHEEL_DELTA_THRESHOLD = 4;
const TOUCH_DELTA_THRESHOLD = 14;
const DEFAULT_LOCK_MS = 1100;
/** Mobile: shorter lock so snaps feel instant, not laggy */
const MOBILE_LOCK_MS = 580;
/** Mobile snap duration (seconds) — desktop keeps lenis duration */
const MOBILE_DURATION = durations.half;

type VirtualScrollEvent = WheelEvent | TouchEvent;

type UseLenisOnePerScrollArgs = {
  regionRef: RefObject<HTMLElement | null>;
  count: number;
  getUnitHeight?: () => number;
  lockMs?: number;
  duration?: number;
};

function isCoarsePointer() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches
  );
}

function stopLenisPropagation(event: VirtualScrollEvent) {
  (
    event as VirtualScrollEvent & { lenisStopPropagation?: boolean }
  ).lenisStopPropagation = true;
  if (event.cancelable) event.preventDefault();
}

/** Snappy native scrollTo with exact pixel landing (no CSS smooth fighting). */
function animateNativeScrollTo(
  root: HTMLElement,
  target: number,
  durationSec: number,
  onComplete: () => void,
) {
  const start = root.scrollTop;
  const delta = target - start;
  if (Math.abs(delta) < 1) {
    root.scrollTop = target;
    onComplete();
    return () => {};
  }

  // Disable CSS smooth for the duration of our RAF tween
  const prevBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";

  let raf = 0;
  let cancelled = false;
  const durationMs = Math.max(180, durationSec * 1000);
  const t0 = performance.now();

  const tick = (now: number) => {
    if (cancelled) return;
    const t = Math.min(1, (now - t0) / durationMs);
    // outCubic — snappier than expo for mobile snaps
    const eased = 1 - Math.pow(1 - t, 3);
    root.scrollTop = start + delta * eased;
    if (t < 1) {
      raf = requestAnimationFrame(tick);
      return;
    }
    root.scrollTop = target;
    root.style.scrollBehavior = prevBehavior;
    onComplete();
  };

  raf = requestAnimationFrame(tick);
  return () => {
    cancelled = true;
    cancelAnimationFrame(raf);
    root.scrollTop = target;
    root.style.scrollBehavior = prevBehavior;
  };
}

/**
 * One gesture → one stop while `regionRef` owns the viewport.
 * Desktop: Lenis. Mobile: native root with faster snap + exact alignment.
 */
export function useLenisOnePerScroll({
  regionRef,
  count,
  getUnitHeight,
  lockMs,
  duration,
}: UseLenisOnePerScrollArgs) {
  const lenis = useLenis();
  const indexRef = useRef(0);
  const lockRef = useRef(false);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const getUnitHeightRef = useRef(getUnitHeight);
  getUnitHeightRef.current = getUnitHeight;

  useEffect(() => {
    if (count <= 0) return;

    const wrapper =
      lenis?.rootElement instanceof HTMLElement
        ? lenis.rootElement
        : getScrollRoot();
    if (!wrapper) return;

    const coarse = isCoarsePointer();
    const scrollDuration =
      duration ?? (coarse ? MOBILE_DURATION : lenisOptions.duration);
    const effectiveLockMs =
      lockMs ?? (coarse ? MOBILE_LOCK_MS : DEFAULT_LOCK_MS);

    let touchGestureConsumed = false;
    let touchStartY = 0;
    let cancelNativeAnim: (() => void) | null = null;

    const clearSafety = () => {
      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
    };

    const unlock = () => {
      lockRef.current = false;
      clearSafety();
    };

    const currentScroll = () => (lenis ? lenis.scroll : wrapper.scrollTop);

    const unitHeight = () => {
      const custom = getUnitHeightRef.current?.();
      if (custom && custom > 0) return custom;
      // Prefer scrollport height so sticky slides land flush
      if (wrapper.clientHeight > 0) return wrapper.clientHeight;
      const region = regionRef.current;
      if (!region) return window.innerHeight;
      return region.offsetHeight / count;
    };

    const regionScrollY = () => {
      const region = regionRef.current;
      if (!region) return null;
      const wrapperTop = wrapper.getBoundingClientRect().top;
      return (
        region.getBoundingClientRect().top - wrapperTop + currentScroll()
      );
    };

    const isCapturing = () => {
      const region = regionRef.current;
      if (!region) return false;
      const regionRect = region.getBoundingClientRect();
      const wrapperRect = wrapper.getBoundingClientRect();
      // Region pinned to (or covering) the top of the scrollport
      return (
        regionRect.top <= wrapperRect.top + 2 &&
        regionRect.bottom > wrapperRect.top + 24
      );
    };

    const syncIndexFromGeometry = () => {
      const origin = regionScrollY();
      if (origin == null) return;
      const h = unitHeight();
      if (h <= 0) return;
      const raw = Math.round((currentScroll() - origin) / h);
      indexRef.current = Math.min(count - 1, Math.max(0, raw));
    };

    const scrollToIndex = (next: number) => {
      const origin = regionScrollY();
      if (origin == null) return;

      const h = unitHeight();
      const target = Math.round(origin + next * h);
      if (Math.abs(target - currentScroll()) < 2) {
        indexRef.current = next;
        if (!lenis) wrapper.scrollTop = target;
        return;
      }

      lockRef.current = true;
      indexRef.current = next;
      clearSafety();
      safetyTimerRef.current = setTimeout(unlock, effectiveLockMs);
      cancelNativeAnim?.();
      cancelNativeAnim = null;

      if (lenis) {
        lenis.scrollTo(target, {
          offset: 0,
          duration: scrollDuration,
          easing: lenisOptions.easing,
          lock: true,
          force: true,
          onComplete: unlock,
        });
        return;
      }

      cancelNativeAnim = animateNativeScrollTo(
        wrapper,
        target,
        scrollDuration,
        unlock,
      );
    };

    const onTouchStart = (event: TouchEvent) => {
      touchGestureConsumed = false;
      touchStartY = event.touches[0]?.clientY ?? 0;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!isCapturing()) return;

      const y = event.touches[0]?.clientY ?? touchStartY;
      const deltaY = touchStartY - y;

      // Hold the viewport still while a snap is running / already consumed
      if (lockRef.current || touchGestureConsumed) {
        if (event.cancelable) event.preventDefault();
        return;
      }

      if (Math.abs(deltaY) < TOUCH_DELTA_THRESHOLD) return;

      syncIndexFromGeometry();
      const dir = deltaY > 0 ? 1 : -1;
      const next = indexRef.current + dir;

      // At edges — let native scroll leave the section
      if (next < 0 || next >= count) return;

      if (event.cancelable) event.preventDefault();
      touchGestureConsumed = true;
      scrollToIndex(next);
    };

    const onWheel = (event: WheelEvent) => {
      if (!isCapturing()) return;
      if (Math.abs(event.deltaY) < WHEEL_DELTA_THRESHOLD) return;

      if (!lockRef.current) syncIndexFromGeometry();
      const dir = event.deltaY > 0 ? 1 : -1;
      const next = indexRef.current + dir;
      if (next < 0 || next >= count) return;

      event.preventDefault();
      if (lockRef.current) return;
      scrollToIndex(next);
    };

    const onVirtualScroll = ({
      deltaY,
      event,
    }: {
      deltaX: number;
      deltaY: number;
      event: VirtualScrollEvent;
    }) => {
      if (!isCapturing()) return;

      const isTouch = event instanceof TouchEvent;
      const threshold = isTouch ? TOUCH_DELTA_THRESHOLD : WHEEL_DELTA_THRESHOLD;
      if (Math.abs(deltaY) < threshold) return;

      if (!lockRef.current) syncIndexFromGeometry();

      const dir = deltaY > 0 ? 1 : -1;
      const next = indexRef.current + dir;
      if (next < 0 || next >= count) return;

      stopLenisPropagation(event);
      if (lockRef.current) return;

      if (isTouch) {
        if (touchGestureConsumed) return;
        touchGestureConsumed = true;
      }

      scrollToIndex(next);
    };

    wrapper.addEventListener("touchstart", onTouchStart, { passive: true });

    if (lenis) {
      lenis.on("virtual-scroll", onVirtualScroll);
    } else {
      wrapper.addEventListener("touchmove", onTouchMove, { passive: false });
      wrapper.addEventListener("wheel", onWheel, { passive: false });
    }

    return () => {
      wrapper.removeEventListener("touchstart", onTouchStart);
      if (lenis) {
        lenis.off("virtual-scroll", onVirtualScroll);
      } else {
        wrapper.removeEventListener("touchmove", onTouchMove);
        wrapper.removeEventListener("wheel", onWheel);
      }
      cancelNativeAnim?.();
      clearSafety();
      lockRef.current = false;
    };
  }, [lenis, regionRef, count, lockMs, duration]);
}
