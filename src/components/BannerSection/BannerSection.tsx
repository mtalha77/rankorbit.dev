"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PrimaryCtaLink } from "@/components/PrimaryCtaLink/PrimaryCtaLink";

const LERP = 0.1;
const GLOW_SIZE = 800;

type BannerSectionProps = {
  heading?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function BannerSection({
  heading = "Tell us what you're building.",
  body = "Send us the problem you are trying to solve. We will come back with a scope, a timeline, and a number.",
  ctaLabel = "Contact us",
  ctaHref = "/contact",
}: BannerSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const targetX = useRef(0);
  const targetY = useRef(0);
  const currentX = useRef(0);
  const currentY = useRef(0);
  const [glowStyle, setGlowStyle] = useState({ x: 0, y: 0 });

  const updateTarget = useCallback((clientX: number, clientY: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    targetX.current = clientX - rect.left - rect.width / 2;
    targetY.current = clientY - rect.top - rect.height / 2;
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const onMouseMove = (e: MouseEvent) => {
      updateTarget(e.clientX, e.clientY);
    };

    let rafId: number | null = null;
    const tick = () => {
      currentX.current += (targetX.current - currentX.current) * LERP;
      currentY.current += (targetY.current - currentY.current) * LERP;
      setGlowStyle({ x: currentX.current, y: currentY.current });
      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [updateTarget]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[75vh] w-full overflow-hidden bg-zinc-100 md:min-h-[100vh] dark:bg-black"
    >
      <div
        className="banner-glow pointer-events-none absolute left-1/2 top-1/2 z-[1] select-none will-change-transform"
        style={{
          width: GLOW_SIZE,
          height: GLOW_SIZE,
          marginLeft: -GLOW_SIZE / 2,
          marginTop: -GLOW_SIZE / 2,
          transform: `translate(${glowStyle.x}px, ${glowStyle.y}px)`,
          background:
            "radial-gradient(circle at center, rgba(147, 51, 234, 0.45) 0%, rgba(147, 51, 234, 0.15) 35%, rgba(147, 51, 234, 0.04) 60%, transparent 75%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 flex min-h-[75vh] flex-col items-center justify-center px-4 py-12 text-center sm:min-h-[100vh] sm:px-6 sm:py-16">
        <h2 className="font-sans text-2xl font-bold uppercase leading-tight text-zinc-950 dark:text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
          {heading}
        </h2>
        <p className="mt-4 max-w-xl font-sans text-base font-normal text-zinc-700 dark:text-white/90 sm:text-lg">
          {body}
        </p>
        <PrimaryCtaLink href={ctaHref} className="mt-8">
          {ctaLabel}
        </PrimaryCtaLink>
      </div>
    </section>
  );
}
