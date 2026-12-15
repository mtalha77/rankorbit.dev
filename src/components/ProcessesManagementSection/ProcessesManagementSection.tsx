"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SLIDES = [
  {
    imageUrl: "/discoveryandkickoff.png",
    line1: "Discovery",
    line2: "& Kickoff",
    body: "A short call to understand the problem, your users, and the constraints you are working inside. We ask the difficult questions at this stage so they do not surface halfway through the build.",
  },
  {
    imageUrl: "/strategy%26plannig.png",
    line1: "Strategy",
    line2: "& Planning",
    body: "You receive a written scope and a fixed quote, typically within three to five working days. Real numbers and a real timeline, not an hourly estimate that moves.",
  },
  {
    imageUrl: "/designansdbuild.png",
    line1: "Design",
    line2: "& Build",
    body: "Design and engineering run together, with progress you can see every week. No black box until launch day, and no surprise at the end about what got built.",
  },
  {
    imageUrl: "/launch%26handoff.png",
    line1: "Launch",
    line2: "& Handoff",
    body: "We deploy, hand over the code and documentation, and stay reachable afterwards. Ongoing support is available on a fixed monthly plan if you want it.",
  },
];

const SCROLL_THRESHOLD = 40;
const SLIDING_DURATION_MS = 1000;
const AUTO_ADVANCE_MS = 5000;

export function ProcessesManagementSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const deltaRef = useRef(0);
  const containerRef = useRef<HTMLElement>(null);
  const goNextRef = useRef<() => void>(() => {});

  const showSlide = useCallback((index: number) => {
    setActiveIndex(index);
    setIsSliding(true);
    deltaRef.current = 0;
    setTimeout(() => setIsSliding(false), SLIDING_DURATION_MS);
  }, []);

  const goPrev = useCallback(() => {
    if (isSliding) return;
    const next = activeIndex <= 0 ? SLIDES.length - 1 : activeIndex - 1;
    showSlide(next);
  }, [activeIndex, isSliding, showSlide]);

  const goNext = useCallback(() => {
    if (isSliding) return;
    const next = activeIndex >= SLIDES.length - 1 ? 0 : activeIndex + 1;
    showSlide(next);
  }, [activeIndex, isSliding, showSlide]);

  goNextRef.current = goNext;

  useEffect(() => {
    const id = setInterval(() => goNextRef.current(), AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.which === 37 || e.which === 38) goPrev();
      if (e.which === 39 || e.which === 40) goNext();
    };
    document.addEventListener("keyup", onKeyUp);
    return () => document.removeEventListener("keyup", onKeyUp);
  }, [goPrev, goNext]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.deltaY < 0) {
        deltaRef.current--;
        if (Math.abs(deltaRef.current) >= SCROLL_THRESHOLD) goPrev();
      } else {
        deltaRef.current++;
        if (deltaRef.current >= SCROLL_THRESHOLD) goNext();
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [goPrev, goNext]);

  return (
    <section
      ref={containerRef}
      className={`slides relative block h-auto min-h-0 w-full max-w-[100vw] overflow-x-hidden bg-[#0a0a0a] transition-colors duration-1000 md:h-screen ${isSliding ? "is-sliding" : ""}`}
      style={{ transitionTimingFunction: "cubic-bezier(0.99, 1, 0.92, 1)" }}
    >
      {/* Process bar – minimal top indicator */}
      <div className="absolute left-1/2 top-4 z-[99] flex w-full max-w-lg -translate-x-1/2 flex-col items-center gap-3 px-4 sm:top-5">
        <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-white/90 sm:text-base">
          How we work
        </h2>
        <div
          className={`flex items-center gap-1.5 ${isSliding ? "pointer-events-none" : ""}`}
          aria-label="Slide progress"
        >
          {SLIDES.map((_, i) => (
            <div key={i} className="flex items-center">
              <button
                type="button"
                onClick={() => showSlide(i)}
                className={`relative z-10 block shrink-0 rounded-full border-0 transition-colors duration-200 focus:outline-none ${
                  i === activeIndex ? "h-2 w-2 bg-white" : "h-1.5 w-1.5 bg-zinc-500 hover:bg-zinc-400"
                }`}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === activeIndex ? "true" : undefined}
              />
              {i < SLIDES.length - 1 && (
                <div className="h-px w-4 bg-zinc-600/60" aria-hidden />
              )}
            </div>
          ))}
        </div>
      </div>

      {SLIDES.map((slide, i) => (
        <section
          key={i}
          className={`slide absolute inset-0 h-full min-h-0 w-full max-w-[100vw] overflow-x-hidden overflow-y-visible p-0 ${i === activeIndex ? "is-active" : ""}`}
          style={{ zIndex: i === activeIndex ? 19 : -1, transition: "z-index 1s ease" }}
        >
          <div className="slide__content absolute left-0 right-0 top-16 mx-auto flex h-auto w-full max-w-lg min-w-0 flex-col gap-3 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-0 sm:top-[4.5rem] sm:gap-4 sm:px-5 md:left-1/2 md:top-[10%] md:block md:h-[80%] md:w-[80%] md:max-w-none md:-translate-x-1/2 md:px-0 md:pb-0 md:pt-0">
            <figure
              className="slide__figure relative m-0 aspect-[16/10] w-full max-w-full shrink-0 overflow-hidden rounded-xl transition-transform duration-500 sm:aspect-[16/9] md:absolute md:inset-0 md:aspect-auto md:h-full md:rounded-2xl"
              style={{ transitionTimingFunction: "cubic-bezier(0.19, 1, 0.22, 1)" }}
            >
              <div
                className="slide__img relative block h-full w-full max-w-full bg-contain bg-center bg-no-repeat bg-scroll md:bg-cover md:bg-fixed"
                style={{
                  backgroundImage: `url(${slide.imageUrl})`,
                  height: i === activeIndex ? "100%" : "0%",
                  transition: i === activeIndex ? "height 0.5s 0.3s cubic-bezier(0.77, 0, 0.175, 1), filter 0.4s 0.1s ease" : "height 1s 1.4s cubic-bezier(0.19, 1, 0.22, 1), filter 0.4s 0.1s ease",
                  filter: isSliding ? "grayscale(100%)" : "grayscale(0%)",
                }}
              />
              <div className="absolute inset-0 rounded-xl bg-[#0a0a0a]/50 md:rounded-2xl" aria-hidden />
            </figure>
            <header className="slide__header relative z-[9] flex w-full min-w-0 shrink-0 flex-col items-start justify-start gap-3 overflow-visible py-1 pb-4 md:h-full md:min-h-0 md:flex-none md:flex-row md:items-center md:justify-center md:overflow-y-hidden md:py-0 md:-translate-x-[5%]">
              <h3 className="slide__title w-full min-w-0 max-w-full font-sans text-[clamp(1.625rem,6.5vw,2.25rem)] font-bold leading-[1.1] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-4xl md:text-7xl md:leading-none">
                <span className="title-line block overflow-y-hidden">
                  <span className="title-line__span">{slide.line1}</span>
                </span>
                <span className="title-line block overflow-y-hidden">
                  <span className="title-line__span">{slide.line2}</span>
                </span>
              </h3>
              <p className="ml-auto max-w-md rounded-xl bg-black/70 px-4 py-3 font-sans text-sm font-medium leading-relaxed text-white shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-md sm:text-base md:hidden">
                {slide.body}
              </p>
            </header>
          </div>
          {/* Desktop: pin body to the far right of the slide */}
          <p className="pointer-events-none absolute top-1/2 right-4 z-20 hidden max-w-[18rem] -translate-y-1/2 rounded-xl bg-black/75 px-5 py-4 font-sans text-base font-medium leading-relaxed text-white shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-md md:pointer-events-auto md:block lg:right-8 lg:max-w-[20rem] lg:text-lg xl:right-12">
            {slide.body}
          </p>
        </section>
      ))}
      {/* In-flow height on mobile: absolute slides do not expand the section; this keeps a compact viewport without a hollow flex gap */}
      <div
        aria-hidden
        className="w-full shrink-0 min-h-[min(26rem,92dvh)] md:hidden"
      />
    </section>
  );
}
