"use client";

import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  VIDEO_SECTION_LABEL,
  VIDEO_SECTION_POSTER_SRC,
  VIDEO_SECTION_SRC,
} from "@/components/VideoSection/video-content";
import { getScrollRoot } from "@/components/SmoothScroll/scroll-root";
import { useLazyInView } from "@/components/SmoothScroll/useLazyInView";
import { radius } from "@/lib/design";

const IN_VIEW_RATIO = 0.25;

function visibleRatio(frame: HTMLElement, root: HTMLElement | null): number {
  const rect = frame.getBoundingClientRect();
  if (rect.height <= 0) return 0;

  const rootRect = root
    ? root.getBoundingClientRect()
    : ({ top: 0, bottom: window.innerHeight } as DOMRect | { top: number; bottom: number });

  const top = Math.max(rect.top, rootRect.top);
  const bottom = Math.min(rect.bottom, rootRect.bottom);
  const visible = Math.max(0, bottom - top);
  return visible / rect.height;
}

/**
 * Showcase video — autoplays muted in view; pauses out of view.
 * Center unmute button unlocks sound (browser requires a click).
 */
export function VideoFrame() {
  const { ref: frameRef, inView: mediaReady } = useLazyInView<HTMLDivElement>({
    rootMargin: "280px 0px",
    once: true,
  });
  const videoRef = useRef<HTMLVideoElement>(null);
  const userStoppedRef = useRef(false);
  const userMutedRef = useRef(false);
  const inViewRef = useRef(false);
  const playTokenRef = useRef(0);
  /** True after user clicks center unmute — keep sound on when scrolling back. */
  const soundOnRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    if (!mediaReady) return;

    let cancelled = false;
    let raf = 0;
    let tries = 0;
    let detachScroll: (() => void) | null = null;
    let observer: IntersectionObserver | null = null;

    const setup = () => {
      const frame = frameRef.current;
      const video = videoRef.current;
      if (!frame || !video) {
        if (tries++ < 30) raf = requestAnimationFrame(setup);
        return;
      }

      const root =
        lenis?.rootElement instanceof HTMLElement
          ? lenis.rootElement
          : getScrollRoot();

      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      video.preload = "auto";

      const pauseOffscreen = () => {
        playTokenRef.current += 1;
        video.muted = true;
        setSoundOn(false);
        video.pause();
        setPlaying(false);
      };

      /** Autoplay muted in view — sound waits for the center unmute click. */
      const playInView = () => {
        if (cancelled || userStoppedRef.current || !inViewRef.current) return;

        const token = ++playTokenRef.current;
        video.muted = true;

        const tryPlay = () => {
          if (
            cancelled ||
            token !== playTokenRef.current ||
            !inViewRef.current ||
            userStoppedRef.current
          ) {
            return;
          }

          void video
            .play()
            .then(() => {
              if (
                cancelled ||
                token !== playTokenRef.current ||
                !inViewRef.current ||
                userStoppedRef.current
              ) {
                video.pause();
                return;
              }
              setPlaying(true);
              // Keep muted until user clicks unmute (unless already unmuted this session).
              if (!userMutedRef.current && soundOnRef.current) {
                video.muted = false;
                setSoundOn(true);
              } else {
                video.muted = true;
                setSoundOn(false);
              }
            })
            .catch(() => {
              if (token !== playTokenRef.current) return;
              setPlaying(false);
              setSoundOn(false);
            });
        };

        if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
          tryPlay();
        } else {
          const onReady = () => {
            video.removeEventListener("loadeddata", onReady);
            video.removeEventListener("canplay", onReady);
            tryPlay();
          };
          video.addEventListener("loadeddata", onReady);
          video.addEventListener("canplay", onReady);
          try {
            video.load();
          } catch {
            /* ignore */
          }
        }
      };

      const applyInView = (next: boolean) => {
        if (next === inViewRef.current) {
          if (next && !userStoppedRef.current && video.paused) playInView();
          return;
        }
        inViewRef.current = next;
        if (next) {
          if (!userStoppedRef.current) playInView();
          return;
        }
        pauseOffscreen();
      };

      const measure = () => {
        if (cancelled) return;
        applyInView(visibleRatio(frame, root) >= IN_VIEW_RATIO);
      };

      const onScroll = () => measure();
      const removers: Array<() => void> = [];

      if (lenis) {
        lenis.on("scroll", onScroll);
        removers.push(() => lenis.off("scroll", onScroll));
      }
      if (root) {
        root.addEventListener("scroll", onScroll, { passive: true });
        removers.push(() => root.removeEventListener("scroll", onScroll));
      } else {
        window.addEventListener("scroll", onScroll, { passive: true });
        removers.push(() => window.removeEventListener("scroll", onScroll));
      }
      detachScroll = () => {
        for (const off of removers) off();
      };

      observer = new IntersectionObserver(() => measure(), {
        root,
        threshold: [0, 0.15, 0.25, 0.5, 0.75, 1],
      });
      observer.observe(frame);
      measure();
    };

    raf = requestAnimationFrame(setup);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      detachScroll?.();
      observer?.disconnect();
      playTokenRef.current += 1;
    };
  }, [lenis, mediaReady, frameRef]);

  const stopVideo = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    userStoppedRef.current = true;
    playTokenRef.current += 1;
    el.pause();
    el.currentTime = 0;
    el.muted = true;
    setSoundOn(false);
    soundOnRef.current = false;
    setPlaying(false);
  }, []);

  const playVideo = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    userStoppedRef.current = false;
    inViewRef.current = true;
    const token = ++playTokenRef.current;

    el.muted = !soundOnRef.current || userMutedRef.current;
    void el
      .play()
      .then(() => {
        if (token !== playTokenRef.current) return;
        setPlaying(true);
        if (soundOnRef.current && !userMutedRef.current) {
          el.muted = false;
          setSoundOn(true);
        } else {
          setSoundOn(false);
        }
      })
      .catch(() => setPlaying(false));
  }, []);

  /** Center control — one click unlocks voice + keeps playing. */
  const enableSound = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;

    userStoppedRef.current = false;
    userMutedRef.current = false;
    inViewRef.current = true;

    el.muted = false;
    void el
      .play()
      .then(() => {
        el.muted = false;
        setPlaying(true);
        setSoundOn(true);
        soundOnRef.current = true;
      })
      .catch(() => {
        // Still try muted play, then unmute inside the click gesture.
        el.muted = true;
        void el
          .play()
          .then(() => {
            el.muted = false;
            setPlaying(true);
            setSoundOn(true);
            soundOnRef.current = true;
          })
          .catch(() => setPlaying(false));
      });
  }, []);

  const toggleMute = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;

    if (!soundOn) {
      enableSound();
      return;
    }

    userMutedRef.current = true;
    el.muted = true;
    setSoundOn(false);
    soundOnRef.current = false;
  }, [enableSound, soundOn]);

  const showCenterUnmute = mediaReady && !soundOn && !userStoppedRef.current;

  return (
    <div
      ref={frameRef}
      className={`group relative aspect-video w-full overflow-hidden bg-zinc-200 dark:bg-zinc-800 ${radius.card28Class} sm:rounded-[32px]`}
    >
      {!mediaReady ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={VIDEO_SECTION_POSTER_SRC}
          alt="Rank Orbit Dev product showcase video preview"
          className="absolute inset-0 h-full w-full object-cover object-center"
          decoding="async"
          loading="lazy"
        />
      ) : (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover object-center"
          muted={!soundOn}
          loop
          playsInline
          preload="auto"
          poster={VIDEO_SECTION_POSTER_SRC}
          aria-label={VIDEO_SECTION_LABEL}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={VIDEO_SECTION_SRC} type="video/mp4" />
        </video>
      )}

      {showCenterUnmute && (
        <button
          type="button"
          onClick={enableSound}
          aria-label="Unmute video"
          className="absolute inset-0 z-[5] flex items-center justify-center bg-black/20 transition-opacity duration-300"
        >
          <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/25 bg-[#0C1013]/65 text-white shadow-lg backdrop-blur-sm transition-[transform,background-color] duration-300 hover:bg-[#0C1013]/8 active:scale-95 sm:size-16 md:size-[4.5rem]">
            <MuteIcon className="size-6 sm:size-7 md:size-8" />
          </span>
        </button>
      )}

      <div className="absolute right-3 bottom-3 z-10 flex items-center gap-2 opacity-100 pointer-events-auto transition-opacity duration-300 md:opacity-0 md:pointer-events-none md:group-hover:opacity-100 md:group-hover:pointer-events-auto md:focus-within:opacity-100 md:focus-within:pointer-events-auto sm:right-4 sm:bottom-4 sm:gap-2.5">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={soundOn ? "Mute video" : "Unmute video"}
          disabled={!mediaReady}
          className="inline-flex size-8 items-center justify-center rounded-full border border-white/20 bg-[#0C1013]/55 text-white backdrop-blur-sm transition-[transform,background-color] duration-300 hover:bg-[#0C1013]/75 active:scale-95 disabled:opacity-50 sm:size-9 md:size-10"
        >
          {soundOn ? <UnmuteIcon /> : <MuteIcon />}
        </button>
        {playing ? (
          <button
            type="button"
            onClick={stopVideo}
            aria-label="Stop video"
            className="inline-flex size-8 items-center justify-center rounded-full border border-white/20 bg-[#0C1013]/55 text-white backdrop-blur-sm transition-[transform,background-color] duration-300 hover:bg-[#0C1013]/75 active:scale-95 sm:size-9 md:size-10"
          >
            <StopIcon />
          </button>
        ) : (
          <button
            type="button"
            onClick={playVideo}
            aria-label="Play video"
            disabled={!mediaReady}
            className="inline-flex size-8 items-center justify-center rounded-full border border-white/20 bg-[#0C1013]/55 text-white backdrop-blur-sm transition-[transform,background-color] duration-300 hover:bg-[#0C1013]/75 active:scale-95 disabled:opacity-50 sm:size-9 md:size-10"
          >
            <PlayIcon />
          </button>
        )}
      </div>
    </div>
  );
}

function StopIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3 sm:size-3.5" fill="currentColor" aria-hidden>
      <rect x="6.5" y="6.5" width="11" height="11" rx="1.5" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 sm:size-4" fill="currentColor" aria-hidden>
      <path d="M8.5 6.8v10.4L18 12 8.5 6.8z" />
    </svg>
  );
}

function UnmuteIcon({ className = "size-3.5 sm:size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M4 9.5v5h3.2L12 18.5V5.5L7.2 9.5H4zm11.1 1.1a2.6 2.6 0 0 1 0 2.8l1.3 1.1a4.4 4.4 0 0 0 0-5l-1.3 1.1zm2.4-2.6a6.2 6.2 0 0 1 0 7.8l1.3 1.2a8 8 0 0 0 0-10.2l-1.3 1.2z" />
    </svg>
  );
}

function MuteIcon({ className = "size-3.5 sm:size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M4 9.5v5h3.2L12 18.5V5.5L7.2 9.5H4zm11.2-.7 1.1 1.1 1.5-1.5 1.1 1.1-1.5 1.5 1.5 1.5-1.1 1.1-1.5-1.5-1.5 1.5-1.1-1.1 1.5-1.5-1.5-1.5 1.1-1.1z" />
    </svg>
  );
}
