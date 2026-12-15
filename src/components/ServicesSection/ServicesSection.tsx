"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

const INTRO = {
  highlight: "One monthly figure.",
  rest: " Everything included.",
  body: "Hosting, maintenance, updates, and support are handled by us on a fixed monthly plan. No surprise invoices when something breaks, no separate line item every time your product needs attention. You know the cost before you commit, and it stays the same after launch.",
};

const MOBILE_VIDEO_SRC = "/Mobile-Application.mp4";
const WEB_VIDEO_SRC = "/web-development.mp4";

const DESIGN_SHOWCASE_IMAGE = "/web-slides.png";

/** Chip: scale/zoom lift + outline hover (same green as contact Send message). */
function TechTag({ label }: { label: string }) {
  return (
    <div className="group flex shrink-0 items-center justify-center px-0.5 py-0.5">
      <div className="relative flex items-center gap-2 transition-transform duration-300 ease-out group-hover:scale-105">
        <span className="rounded-md border border-zinc-300 bg-white/90 px-2.5 py-1 opacity-90 shadow-sm transition-all duration-300 ease-out group-hover:border-[#04E885] group-hover:bg-white group-hover:opacity-100 group-hover:shadow-[0_4px_20px_-8px_rgba(4,232,133,0.2)] dark:border-zinc-600/90 dark:bg-white/[0.08] dark:opacity-70 dark:group-hover:border-[#04E885]/80 dark:group-hover:bg-white/15 dark:group-hover:shadow-[0_4px_20px_-8px_rgba(4,232,133,0.15)] sm:px-3 sm:py-1.5">
          <span className="whitespace-nowrap font-sans text-xs font-medium leading-tight tracking-tight text-zinc-800 opacity-90 transition-all duration-300 ease-out group-hover:text-[#04E885] group-hover:opacity-100 dark:text-white dark:opacity-70 dark:group-hover:text-[#04E885] sm:text-sm">
            {label}
          </span>
        </span>
      </div>
    </div>
  );
}

const TABS = [
  {
    title: "Mobile App Development",
    description:
      "We build native and cross platform apps that hold up in the real world, on real devices, under real load. Our team handles the parts most builds get wrong: offline behaviour, push notifications that actually arrive, app store submission, and performance on the mid range phones your users are carrying. From a first release to a scaled product, we build for the version of your app that exists two years from now, not just the one that ships next month.",
    tech: ["Swift", "React Native", "Flutter", "Kotlin"],
  },
  {
    title: "Product Design",
    description:
      "Design here is not decoration. Every screen we produce is built to move a user toward the thing your business needs them to do, whether that is signing up, checking out, or completing a task without opening support. We design in the browser and in Figma, test flows before they get built, and hand engineering a system rather than a picture. The result is a product that feels considered on the first open and stays usable as you add to it.",
    tech: ["Figma", "After Effects", "Illustrator", "Blender", "Cinema 4D"],
  },
  {
    title: "Web Development",
    description:
      "We build web applications and platforms that carry real traffic, real data, and real transactions. Clean architecture, readable code your future team can pick up, and performance that holds across devices and browsers. Whether it is a SaaS platform, an internal system replacing manual processes, or a customer facing product, we build it to be extended rather than rebuilt.",
    tech: ["ReactJS", "VueJS", "NodeJS", "Webflow"],
  },
];

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sentinelRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const rafRef = useRef<number | null>(null);
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null);
  const webVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const updateIndex = () => {
      if (typeof window === "undefined") return;
      const threshold = window.innerHeight * 0.4;
      let index = 0;
      for (let i = sentinelRefs.current.length - 1; i >= 0; i--) {
        const el = sentinelRefs.current[i];
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= threshold) {
            index = i;
            break;
          }
        }
      }
      setActiveIndex(index);
    };

    const tick = () => {
      updateIndex();
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  /** Play when tab is active; if the file is still buffering, retry on canplay (same pattern for both clips). */
  useEffect(() => {
    const syncVideo = (ref: RefObject<HTMLVideoElement | null>, tabIndex: number) => {
      const v = ref.current;
      if (!v) return;
      if (activeIndex !== tabIndex) {
        v.pause();
        return;
      }
      const tryPlay = () => {
        void v.play().catch(() => {});
      };
      tryPlay();
      if (v.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
        const onReady = () => tryPlay();
        v.addEventListener("canplay", onReady, { once: true });
        v.addEventListener("loadeddata", onReady, { once: true });
      }
    };
    syncVideo(mobileVideoRef, 0);
    syncVideo(webVideoRef, 2);
  }, [activeIndex]);

  return (
    <>
      {/* Mobile: no fixed viewport height — old h-[60vh] centered copy in empty space. Desktop keeps tall hero. */}
      <div className="relative flex flex-col items-center justify-center bg-zinc-100 px-3 py-8 sm:py-12 md:min-h-[65vh] md:py-16 lg:min-h-[90vh] lg:py-0 dark:bg-black">
        <div className="relative z-10 mx-auto w-full max-w-[30rem] text-center sm:sticky sm:top-[50px] sm:px-0 lg:top-[50px]">
          <h2 className="font-sans text-[clamp(1.5rem,5vw,2.8125rem)] font-medium leading-tight tracking-tight text-zinc-950 sm:leading-none dark:text-white">
            <span className="inline-block border-b-2 border-[#04E885]">{INTRO.highlight}</span>
            {INTRO.rest}
          </h2>
          <p className="mt-4 font-sans text-base text-zinc-600 sm:mt-12 sm:text-lg md:mt-14 dark:text-zinc-500">
            {INTRO.body}
          </p>
        </div>
      </div>

      <section className="relative z-[2] rounded-2xl bg-zinc-100 dark:bg-black">
        <div className="px-[3.3%] pb-12 pt-8 sm:px-4 sm:pb-8 sm:pt-8 md:pb-12">
          <div className="relative min-h-[300vh] sm:min-h-[320vh]">
            <div ref={(el) => { sentinelRefs.current[0] = el; }} className="pointer-events-none absolute left-0 top-0 h-px w-px" aria-hidden />
            <div ref={(el) => { sentinelRefs.current[1] = el; }} className="pointer-events-none absolute left-0 h-px w-px" style={{ top: "100vh" }} aria-hidden />
            <div ref={(el) => { sentinelRefs.current[2] = el; }} className="pointer-events-none absolute left-0 h-px w-px" style={{ top: "200vh" }} aria-hidden />
            <div className="sticky top-[5vh] flex h-[100dvh] max-h-[100dvh] min-h-0 flex-col sm:h-screen">
              {/* Mobile: stack — grid must have explicit height so the 1fr media row gets space (absolutely positioned video has no intrinsic height). */}
              <div className="mx-auto grid h-full min-h-0 w-full max-w-[120rem] grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-3 px-0 sm:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)] sm:grid-rows-1 sm:gap-4">
                <div className="flex min-h-0 flex-col justify-center rounded-xl border border-zinc-200 bg-white p-4 sm:h-full sm:justify-end sm:p-6 dark:border-transparent dark:bg-zinc-950">
                  {/* Explicit height on small screens so absolute tab layers have a box; sm+ fills grid cell */}
                  <div className="relative h-[min(40vh,360px)] w-full shrink-0 sm:h-full sm:min-h-0">
                    {TABS.map((tab, i) => (
                      <div
                        key={i}
                        className="absolute inset-0 flex flex-col justify-center gap-4 text-center transition-opacity duration-700 ease-in-out"
                        style={{
                          opacity: activeIndex === i ? 1 : 0,
                          pointerEvents: activeIndex === i ? "auto" : "none",
                          zIndex: activeIndex === i ? 1 : 0,
                        }}
                      >
                        <h2 className="font-sans text-xl font-medium leading-tight tracking-tight text-zinc-900 sm:text-[2.125rem] dark:text-zinc-100">
                          {tab.title}
                        </h2>
                        <div className="h-px w-full bg-zinc-300 dark:bg-zinc-500" />
                        <p className="font-sans text-sm text-zinc-600 sm:text-base dark:text-zinc-400">{tab.description}</p>
                        <div className="mt-3 flex flex-wrap justify-center gap-2 sm:gap-2.5">
                          {tab.tech.map((t) => (
                            <TechTag key={t} label={t} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative h-full min-h-[30vh] w-full min-w-0 overflow-hidden rounded-xl border border-zinc-200 sm:min-h-0 dark:border-transparent">
                  {TABS.map((tab, i) => (
                    <div
                      key={i}
                      className="absolute inset-0 z-0 overflow-hidden rounded-xl transition-opacity duration-700 ease-in-out"
                      style={{
                        opacity: activeIndex === i ? 1 : 0,
                        pointerEvents: activeIndex === i ? "auto" : "none",
                        zIndex: activeIndex === i ? 1 : 0,
                      }}
                    >
                      {i === 0 ? (
                        <video
                          ref={mobileVideoRef}
                          src={MOBILE_VIDEO_SRC}
                          className="absolute inset-0 h-full w-full object-cover"
                          muted
                          loop
                          playsInline
                          preload="auto"
                          aria-label="Mobile app development showcase"
                        />
                      ) : i === 2 ? (
                        <video
                          ref={webVideoRef}
                          src={WEB_VIDEO_SRC}
                          className="absolute inset-0 h-full w-full object-cover"
                          muted
                          loop
                          playsInline
                          preload="auto"
                          aria-label="Web development showcase"
                        />
                      ) : (
                        <img
                          src={DESIGN_SHOWCASE_IMAGE}
                          alt="Web design portfolio showcase"
                          className="absolute inset-0 h-full w-full object-cover object-center"
                          loading="lazy"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
