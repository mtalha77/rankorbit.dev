"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { HeroCtas } from "@/components/Hero/HeroCtas";
import { HeroHeading } from "@/components/Hero/HeroHeading";
import { HeroSocialProof } from "@/components/Hero/HeroSocialProof";
import {
  HERO_VIDEO_POSTER,
  HERO_VIDEO_POSTER_MOBILE,
  HERO_VIDEO_SRC,
  HERO_VIDEO_SRC_MOBILE,
} from "@/lib/media";

export function Hero() {
  const pathname = usePathname();
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const el = heroVideoRef.current;
    if (!el) return;

    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;
    el.loop = true;

    const tryPlay = () => {
      void el.play().catch(() => {});
    };

    // The still frame under the video is already on screen, so the video file
    // does not need to compete with the page for the connection. Larger
    // screens start it straight away, as before. Phones start it once the
    // page has finished loading.
    let cancelled = false;
    let timer: number | undefined;
    const start = () => {
      if (cancelled) return;
      tryPlay();
    };
    const startAfterLoad = () => {
      timer = window.setTimeout(start, 300);
    };
    const isPhone = window.matchMedia("(max-width: 767px)").matches;
    if (!isPhone || document.readyState === "complete") {
      start();
    } else {
      window.addEventListener("load", startAfterLoad, { once: true });
    }
    el.addEventListener("loadeddata", tryPlay);
    el.addEventListener("canplay", tryPlay);
    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
      window.removeEventListener("load", startAfterLoad);
      el.removeEventListener("loadeddata", tryPlay);
      el.removeEventListener("canplay", tryPlay);
    };
  }, [pathname]);

  const isHome = pathname === "/";
  /** Home + projects list: full hero matches dark-mode look even when the site theme is light. */
  const heroForceDark = pathname === "/" || pathname === "/projects";

  return (
    <section
      id="hero"
      className={`relative flex w-full max-w-[100vw] flex-col overflow-hidden ${
        heroForceDark ? "bg-[#0a0a0a]" : "bg-zinc-100 dark:bg-[#0a0a0a]"
      } ${
        isHome || pathname === "/projects"
          ? "min-h-[72vh] shrink-0 sm:min-h-[78vh] lg:min-h-[min(860px,88vh)]"
          : "min-h-0 min-h-[calc(100vh-7rem)] flex-1"
      }`}
    >
      {/* Background video — home page only; asset + playback unchanged */}
      {pathname === "/" && (
        <div className="pointer-events-none absolute inset-y-0 left-1/2 z-0 h-full w-screen max-w-[100vw] min-w-full -translate-x-1/2 overflow-hidden bg-[#0a0a0a]">
          {/* First frame of the video as a plain image, so the hero paints with the
              page instead of waiting for the video file. The video sits on top and
              covers it as soon as it can play; same frame, same position. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERO_VIDEO_POSTER}
            srcSet={`${HERO_VIDEO_POSTER_MOBILE} 720w, ${HERO_VIDEO_POSTER} 1280w`}
            sizes="100vw"
            alt=""
            aria-hidden
            fetchPriority="high"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-contain object-center max-xl:object-contain xl:object-cover"
          />
          <video
            key={HERO_VIDEO_SRC}
            ref={heroVideoRef}
            className="absolute inset-0 h-full w-full object-contain object-center max-xl:object-contain xl:object-cover"
            poster={HERO_VIDEO_POSTER}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
          >
            {/* Phones get the same video at phone width; larger screens are unchanged. */}
            <source src={HERO_VIDEO_SRC_MOBILE} media="(max-width: 767px)" type="video/mp4" />
            <source src={HERO_VIDEO_SRC} type="video/mp4" />
          </video>
          <div className="absolute inset-0 z-[2] bg-[#0a0a0a]/45" aria-hidden />
        </div>
      )}

      {/* Optional: very subtle darker silhouette on right for depth */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div
          className={`absolute right-0 top-1/2 h-[70%] w-[45%] -translate-y-1/2 rounded-full blur-[100px] ${
            heroForceDark ? "bg-black/50" : "bg-zinc-400/30 dark:bg-black/50"
          }`}
          aria-hidden
        />
      </div>

      <div className="relative z-10 flex w-full min-w-0 flex-1 flex-col px-4 pt-20 pb-24 sm:px-6 sm:pt-24 sm:pb-28 md:px-8 lg:px-12">
        <div className="relative flex min-h-0 flex-1 flex-col lg:min-h-[520px]">
          {/* Figma home hero — centered copy + CTAs */}
          {isHome && (
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-1 flex-col items-center justify-center"
            >
              <HeroHeading />
              <HeroCtas />
            </motion.div>
          )}

          {/* Blue & purple cards — projects page only (hidden on home) */}
          {pathname !== "/" && (
            <motion.div
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 top-1/2 z-[2] flex -translate-x-1/2 -translate-y-1/2 justify-center"
              aria-hidden
            >
              <div className="relative h-[280px] w-[200px] sm:h-[400px] sm:w-[280px] lg:h-[440px] lg:w-[320px]">
                <div
                  className="absolute left-0 top-1/2 h-[220px] w-[160px] -translate-y-1/2 -translate-x-3 rotate-[-5deg] overflow-hidden rounded-lg border-2 border-purple-800/90 bg-purple-950 shadow-2xl sm:h-[340px] sm:w-[240px] lg:h-[380px] lg:w-[270px]"
                  aria-hidden
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-purple-950 to-black" />
                </div>
                <div className="absolute right-0 top-1/2 h-[240px] w-[180px] -translate-y-1/2 translate-x-1.5 rotate-[5deg] overflow-hidden rounded-lg border-2 border-blue-600 bg-blue-800 shadow-2xl sm:h-[360px] sm:w-[260px] lg:h-[400px] lg:w-[300px]">
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-blue-950"
                    aria-hidden
                  />
                  <div
                    className="absolute inset-0 bg-blue-950/20 mix-blend-multiply"
                    aria-hidden
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Main heading — projects page only */}
          {pathname !== "/" && (
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-1/2 top-1/2 z-10 w-full -translate-x-1/2 -translate-y-1/2 px-4 text-center"
            >
              <h1 className="font-sans text-3xl font-bold uppercase leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                <span className="block">Building </span>
                <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                  Intelligent Digital
                </span>
                <span className="block">Growth Systems</span>
              </h1>
            </motion.div>
          )}
        </div>
      </div>

      {/* Figma social proof — home only, bottom-right on desktop */}
      {isHome && (
        <motion.div
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-6 left-0 right-0 z-30 flex justify-center px-4 sm:bottom-8 sm:left-auto sm:right-8 sm:justify-end md:right-10 lg:right-12"
        >
          <HeroSocialProof />
        </motion.div>
      )}

    </section>
  );
}
