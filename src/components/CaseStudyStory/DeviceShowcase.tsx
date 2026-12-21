"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { CaseStudyImage } from "@/lib/case-studies";

/*
 * 3D device scene for the project hero: a tilted laptop with a phone beside it (and an
 * optional second phone behind). Tall full-page captures scroll slowly inside the screens.
 * The scene leans toward the pointer on desktop; motion stops for prefers-reduced-motion.
 */

const css = `
@keyframes ro-scroll { 0%, 12% { background-position: 50% 0%; } 88%, 100% { background-position: 50% 100%; } }
@keyframes ro-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -10px; } }
.ro-screen { background-size: 100% auto; background-repeat: no-repeat; background-position: 50% 0%; }
.ro-screen[data-scroll="true"] { animation: ro-scroll var(--ro-dur, 22s) ease-in-out infinite alternate; animation-delay: var(--ro-delay, 0s); }
.ro-float { animation: ro-float 7s ease-in-out infinite; animation-delay: var(--ro-delay, 0s); }
.ro-card .ro-screen[data-scroll="true"], .ro-card .ro-float { animation-play-state: paused; }
.ro-card:hover .ro-screen[data-scroll="true"], .ro-card:hover .ro-float, .group:hover .ro-card .ro-screen[data-scroll="true"], .group:hover .ro-card .ro-float { animation-play-state: running; }
.ro-stage { transform: rotateX(calc(6deg + var(--ro-rx, 0deg))) rotateY(calc(-14deg + var(--ro-ry, 0deg))); transition: transform 0.6s cubic-bezier(.2,.7,.2,1); transform-style: preserve-3d; }
.ro-stage-flat { transform: rotateX(calc(4deg + var(--ro-rx, 0deg))) rotateY(var(--ro-ry, 0deg)); transition: transform 0.6s cubic-bezier(.2,.7,.2,1); transform-style: preserve-3d; }
@media (prefers-reduced-motion: reduce) {
  .ro-screen[data-scroll="true"], .ro-float { animation: none; }
  .ro-stage, .ro-stage-flat { transition: none; }
}
`;

function Screen({
  image,
  className,
  duration,
  delay = 0,
}: {
  image: CaseStudyImage;
  className: string;
  duration: number;
  delay?: number;
}) {
  // Skeleton handoff: shimmer until the capture has loaded, then fade the screen in.
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const img = new Image();
    img.onload = () => setLoaded(true);
    img.src = image.src;
  }, [image.src]);

  return (
    <>
      <span aria-hidden className={`ro-skeleton absolute inset-0 transition-opacity duration-500 ${loaded ? "opacity-0" : "opacity-100"}`} />
      <div
        role="img"
        aria-label={image.alt}
        data-scroll={image.scroll ? "true" : "false"}
        className={`ro-screen transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
        style={
          {
            backgroundImage: `url(${image.src})`,
            "--ro-dur": `${duration}s`,
            "--ro-delay": `${delay}s`,
          } as CSSProperties
        }
      />
    </>
  );
}

function Laptop({ image }: { image: CaseStudyImage }) {
  return (
    <div className="relative w-full" style={{ transformStyle: "preserve-3d" }}>
      <div className="relative rounded-t-[0.9rem] bg-gradient-to-b from-[#2b2b2e] to-[#141416] p-[1.6%] pb-[2%] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.55)] ring-1 ring-white/10 sm:rounded-t-[1.3rem]">
        <span className="absolute top-[0.6%] left-1/2 size-1 -translate-x-1/2 rounded-full bg-zinc-500 sm:size-1.5" aria-hidden />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.25rem] bg-white sm:rounded-[0.4rem]">
          <Screen image={image} className="absolute inset-0" duration={24} />
          <span
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent"
            aria-hidden
          />
        </div>
      </div>
      <div className="relative -mx-[6%] h-2 rounded-b-[1.2rem] bg-gradient-to-b from-[#c9c9cf] to-[#8a8a91] shadow-[0_30px_40px_-14px_rgba(0,0,0,0.5)] sm:h-3" aria-hidden>
        <span className="absolute top-0 left-1/2 h-1/2 w-[16%] -translate-x-1/2 rounded-b-md bg-black/15" />
      </div>
    </div>
  );
}

function Phone({ image, delay = 0, className = "", style }: { image: CaseStudyImage; delay?: number; className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={style}>
      <div className="ro-float" style={{ "--ro-delay": `${delay}s` } as CSSProperties}>
        <div className="relative rounded-[1.6rem] bg-gradient-to-b from-[#2c2c2f] to-[#0e0e10] p-[4.5%] shadow-[0_40px_70px_-25px_rgba(0,0,0,0.7)] ring-1 ring-white/15 sm:rounded-[2rem]">
          <div className="relative aspect-[9/19] overflow-hidden rounded-[1.25rem] bg-white sm:rounded-[1.6rem]">
            <Screen image={image} className="absolute inset-0" duration={20} delay={delay + 2} />
            <span className="absolute top-[2.2%] left-1/2 h-[3.4%] w-[32%] -translate-x-1/2 rounded-full bg-black" aria-hidden />
            <span
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeviceShowcase({
  desktop,
  phones = [],
  variant = "hero",
}: {
  desktop?: CaseStudyImage;
  phones?: CaseStudyImage[];
  /** "card": sized to its container, and the screens scroll only on hover. */
  variant?: "hero" | "card";
}) {
  const card = variant === "card";
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--ro-ry", `${(x * 12).toFixed(2)}deg`);
    ref.current.style.setProperty("--ro-rx", `${(-y * 8).toFixed(2)}deg`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--ro-ry", "0deg");
    ref.current?.style.setProperty("--ro-rx", "0deg");
  };

  const glow = (
    <span
      className="pointer-events-none absolute inset-x-[10%] top-[20%] bottom-[5%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(5,255,133,0.28),transparent)] blur-2xl dark:bg-[radial-gradient(closest-side,rgba(5,255,133,0.18),transparent)]"
      aria-hidden
    />
  );

  // Phones only (mobile apps): a fan of phones.
  if (!desktop) {
    const n = phones.length;
    return (
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={`relative mx-auto w-full ${card ? "ro-card py-2" : "py-6"}`}
        style={{ perspective: "1600px", maxWidth: card ? "460px" : "min(640px, calc((100svh - 13rem) * 1.25))" }}
      >
        <style>{css}</style>
        {glow}
        <div className="ro-stage-flat flex items-center justify-center">
          {phones.map((p, i) => {
            const mid = (n - 1) / 2;
            const off = i - mid;
            return (
              <Phone
                key={p.src}
                image={p}
                delay={i * 0.6}
                className="-mx-[2.5%] w-[26%] max-w-[170px] shrink-0"
                style={{
                  transform: `rotateY(${-off * 16}deg) translateZ(${-Math.abs(off) * 60}px) translateY(${Math.abs(off) * 14}px)`,
                  zIndex: 10 - Math.round(Math.abs(off) * 2),
                }}
              />
            );
          })}
        </div>
      </div>
    );
  }

  const [front, back] = phones;
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative mx-auto w-full px-[4%] ${card ? "ro-card py-4" : "py-6 sm:py-8"}`}
      style={{ perspective: "2000px", maxWidth: card ? undefined : "min(880px, calc((100svh - 13rem) * 1.4))" }}
    >
      <style>{css}</style>
      {glow}
      <div className="ro-stage relative">
        {/* Laptop on the left; phones stand beside it so they never cover the laptop screen. */}
        <div className={`relative z-10 ${back ? "w-[70%]" : front ? "w-[75%]" : "mx-auto w-[88%]"}`}>
          <Laptop image={desktop} />
        </div>
        {back ? (
          <Phone
            image={back}
            delay={1.4}
            className="absolute right-[15%] bottom-[16%] z-0 w-[16%]"
            style={{ transform: "translateZ(-40px) rotateY(-6deg)" }}
          />
        ) : null}
        {front ? (
          <Phone
            image={front}
            delay={0.4}
            className={`absolute right-0 bottom-[-4%] z-20 ${back ? "w-[18%]" : "w-[21%]"}`}
            style={{ transform: "translateZ(60px) rotateY(-8deg)" }}
          />
        ) : null}
      </div>
    </div>
  );
}
