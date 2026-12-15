"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  type Transition,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ABOUT_PAGE } from "@/components/AboutPage/content";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { getScrollRoot } from "@/components/SmoothScroll/scroll-root";
import { easeOutExpo, sectionPaddingX } from "@/lib/design";

type StoryItem = (typeof ABOUT_PAGE.storyline.items)[number];
type ScrollDir = "up" | "down";

const smooth: Transition = {
  duration: 1.05,
  ease: easeOutExpo,
};

const ENTER_LINE = 0.72;
const EXIT_LINE = 0.58;

function useStorylineScrollDir(): ScrollDir {
  const lenis = useLenis();
  const [dir, setDir] = useState<ScrollDir>("down");
  const lastY = useRef(0);

  useEffect(() => {
    const apply = (y: number) => {
      if (Math.abs(y - lastY.current) < 0.5) return;
      setDir(y > lastY.current ? "down" : "up");
      lastY.current = y;
    };

    if (lenis) {
      lastY.current = lenis.scroll;
      const onScroll = ({ scroll }: { scroll: number }) => apply(scroll);
      lenis.on("scroll", onScroll);
      return () => {
        lenis.off("scroll", onScroll);
      };
    }

    const root = getScrollRoot();
    const read = () => root?.scrollTop ?? window.scrollY ?? 0;
    lastY.current = read();
    const onScroll = () => apply(read());
    const target: HTMLElement | Window = root ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [lenis]);

  return dir;
}

type StorylineEntryProps = {
  item: StoryItem;
  index: number;
  reduceMotion: boolean | null;
  scrollDir: ScrollDir;
  onVisibleChange: (id: string, visible: boolean) => void;
};

function StorylineEntry({
  item,
  index,
  reduceMotion,
  scrollDir,
  onVisibleChange,
}: StorylineEntryProps) {
  const ref = useRef<HTMLLIElement>(null);
  const lenis = useLenis();
  const [visible, setVisible] = useState(false);
  const imageLeft = index % 2 === 0;
  const fromX = imageLeft ? -52 : 52;
  const dirRef = useRef(scrollDir);
  const visibleRef = useRef(false);
  dirRef.current = scrollDir;

  const setCardVisible = useCallback(
    (next: boolean) => {
      if (visibleRef.current === next) return;
      visibleRef.current = next;
      setVisible(next);
      onVisibleChange(item.id, next);
    },
    [item.id, onVisibleChange],
  );

  useEffect(() => {
    if (reduceMotion) {
      setCardVisible(true);
      return;
    }

    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const mid = rect.top + rect.height * 0.45;
      const line = mid / window.innerHeight;
      const dir = dirRef.current;

      if (dir === "down" && line <= ENTER_LINE) setCardVisible(true);
      else if (dir === "up" && line >= EXIT_LINE) setCardVisible(false);
    };

    measure();

    if (lenis) {
      lenis.on("scroll", measure);
      return () => {
        lenis.off("scroll", measure);
      };
    }

    const root = getScrollRoot();
    const target: HTMLElement | Window = root ?? window;
    target.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      target.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [lenis, reduceMotion, setCardVisible]);

  const show = reduceMotion || visible;

  return (
    <li ref={ref} className="relative max-md:pl-[3rem]">
      <motion.div
        className="relative z-10 mb-5 flex items-center gap-3 md:absolute md:top-1/2 md:left-1/2 md:mb-0 md:-translate-x-1/2 md:-translate-y-1/2 md:flex-col md:gap-0"
        initial={false}
        animate={
          show ? { scale: 1, opacity: 1 } : { scale: 0.78, opacity: 0 }
        }
        transition={{ ...smooth, duration: 0.9, delay: show ? 0.08 : 0 }}
      >
        <span
          aria-hidden
          className="absolute top-1/2 right-full h-px w-[2rem] -translate-y-1/2 bg-zinc-200 dark:bg-white/15 md:hidden"
        />
        <span className="inline-flex rounded-full border border-[#05FF85]/40 bg-white px-3.5 py-1.5 font-sans text-base font-semibold tracking-[0.08em] text-[#049B56] shadow-sm dark:border-[#05FF85]/35 dark:bg-[#141414] dark:text-[#05FF85]">
          {item.year}
        </span>
      </motion.div>

      <div className="grid items-center gap-6 md:grid-cols-2 md:gap-14 lg:gap-20">
        <motion.div
          className={imageLeft ? "md:order-1" : "md:order-2"}
          initial={false}
          animate={
            show
              ? { opacity: 1, x: 0, scale: 1 }
              : { opacity: 0, x: fromX, scale: 0.96 }
          }
          transition={{ ...smooth, delay: show ? 0.03 : 0 }}
        >
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-100 dark:border-white/10 dark:bg-[#141414]">
            <Image
              src={item.imageSrc}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            />
          </div>
        </motion.div>

        <motion.div
          className={
            imageLeft
              ? "md:order-2 md:pl-4"
              : "md:order-1 md:pr-4 md:text-right"
          }
          initial={false}
          animate={
            show
              ? { opacity: 1, x: 0, y: 0 }
              : { opacity: 0, x: -fromX * 0.5, y: 22 }
          }
          transition={{ ...smooth, delay: show ? 0.12 : 0 }}
        >
          <h3 className="font-sans text-[1.75rem] font-bold tracking-[0.02em] text-[#0C1013] dark:text-white md:text-3xl">
            {item.title}
          </h3>
          <p
            className={`mt-3 font-sans text-lg leading-[1.7] tracking-[-0.01em] text-[#757472] dark:text-zinc-400 md:text-xl ${
              imageLeft ? "md:max-w-md" : "md:ml-auto md:max-w-md"
            }`}
          >
            {item.description}
          </p>
        </motion.div>
      </div>
    </li>
  );
}

/** Spine length = visible cards / total — grows and shrinks with each card. */
export function AboutStoryline() {
  const { storyline } = ABOUT_PAGE;
  const reduceMotion = useReducedMotion();
  const scrollDir = useStorylineScrollDir();
  const total = storyline.items.length;
  const visibleIds = useRef(new Set<string>());
  const [visibleCount, setVisibleCount] = useState(0);

  const onVisibleChange = useCallback((id: string, visible: boolean) => {
    if (visible) visibleIds.current.add(id);
    else visibleIds.current.delete(id);
    setVisibleCount(visibleIds.current.size);
  }, []);

  const spineScale = reduceMotion
    ? 1
    : total > 0
      ? visibleCount / total
      : 0;

  return (
    <section
      id="storyline"
      aria-labelledby="about-storyline-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-12 md:gap-16 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <DedicatedSectionHeading
              badge={storyline.badge}
              title={storyline.title}
              description={storyline.description}
              titleId="about-storyline-heading"
              align="center"
              stackedTitle
            />
          </div>
        </ScrollReveal>

        <div className="relative mx-auto w-full max-w-5xl">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute top-0 bottom-0 left-4 w-px origin-top bg-zinc-200 dark:bg-white/15 md:left-1/2 md:-translate-x-1/2"
            initial={false}
            animate={{ scaleY: spineScale }}
            transition={{ duration: 1.05, ease: easeOutExpo }}
          />

          <ul className="flex flex-col gap-20 md:gap-28 lg:gap-32">
            {storyline.items.map((item, index) => (
              <StorylineEntry
                key={item.id}
                item={item}
                index={index}
                reduceMotion={reduceMotion}
                scrollDir={scrollDir}
                onVisibleChange={onVisibleChange}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
