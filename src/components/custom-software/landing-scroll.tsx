"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { LandingScrollRootProvider } from "@/components/custom-software/scroll-reveal";

let landingLenis: Lenis | null = null;

export function scrollLandingTo(top: number) {
  if (!landingLenis) return false;
  landingLenis.scrollTo(top, { force: true });
  return true;
}

export function LandingScroll({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrapper = rootRef.current;
    const content = wrapper?.firstElementChild;
    if (!wrapper || !(content instanceof HTMLElement)) return;

    const scrollToHash = () => {
      const hash = window.location.hash.slice(1);
      const target = hash ? document.getElementById(hash) : null;
      if (!target) return;
      const headerOffset = 88;
      const top =
        target.getBoundingClientRect().top -
        wrapper.getBoundingClientRect().top +
        wrapper.scrollTop -
        headerOffset;
      if (!scrollLandingTo(top)) wrapper.scrollTo({ top, behavior: "instant" });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scrollToHash();
      return;
    }

    const lenis = new Lenis({
      wrapper,
      content,
      eventsTarget: wrapper,
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: true,
    });
    landingLenis = lenis;
    requestAnimationFrame(scrollToHash);

    return () => {
      lenis.destroy();
      if (landingLenis === lenis) landingLenis = null;
    };
  }, [ready]);

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        const next = Boolean(node);
        if (next !== ready) setReady(next);
      }}
      data-csd-scroll
      className="h-dvh overflow-x-clip overflow-y-auto bg-transparent text-[#0C1013]"
    >
      <LandingScrollRootProvider rootRef={rootRef} ready={ready}>
        <div>{children}</div>
      </LandingScrollRootProvider>
    </div>
  );
}
