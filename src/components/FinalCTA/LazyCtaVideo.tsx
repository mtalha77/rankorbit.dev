"use client";

import { FINAL_CTA_VIDEO } from "@/components/FinalCTA/final-cta-content";
import { useLazyInView } from "@/components/SmoothScroll/useLazyInView";
import { useEffect, useRef } from "react";

/**
 * CTA backdrop video — mounts only when the section is near the viewport.
 */
export function LazyCtaVideo() {
  const { ref, inView } = useLazyInView<HTMLDivElement>({
    rootMargin: "320px 0px",
    once: true,
  });
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!inView) return;
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    void el.play().catch(() => {});
  }, [inView]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {!inView ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={FINAL_CTA_VIDEO.poster}
          alt="" aria-hidden
          className="absolute inset-0 h-full w-full object-cover object-center"
          decoding="async"
          loading="lazy"
        />
      ) : (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={FINAL_CTA_VIDEO.poster}
        >
          <source src={FINAL_CTA_VIDEO.src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
