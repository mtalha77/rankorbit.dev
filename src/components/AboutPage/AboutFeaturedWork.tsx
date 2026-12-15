"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ABOUT_PAGE } from "@/components/AboutPage/content";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { easeOutExpo, sectionPaddingX } from "@/lib/design";

/** Featured case split — crossfade between projects. */
export function AboutFeaturedWork() {
  const { featuredWork } = ABOUT_PAGE;
  const items = featuredWork.items;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const active = items[index] ?? items[0];

  if (!active) return null;

  const go = (dir: -1 | 1) => {
    setDirection(dir);
    setIndex((current) => (current + dir + items.length) % items.length);
  };

  const slide = reduceMotion
    ? { enter: { opacity: 1 }, center: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        enter: { opacity: 0, x: direction * 28, scale: 0.985 },
        center: { opacity: 1, x: 0, scale: 1 },
        exit: { opacity: 0, x: direction * -20, scale: 0.99 },
      };

  const arrowControls = (
    <div className="mt-4 flex items-center gap-2 sm:mt-5">
      <button
        type="button"
        aria-label="Previous project"
        onClick={() => go(-1)}
        className="inline-flex size-11 items-center justify-center rounded-full bg-[#05FF85] text-[#0C1013] transition-transform hover:scale-105 active:scale-95"
      >
        <ChevronLeft className="size-5" strokeWidth={2} />
      </button>
      <button
        type="button"
        aria-label="Next project"
        onClick={() => go(1)}
        className="inline-flex size-11 items-center justify-center rounded-full bg-[#05FF85] text-[#0C1013] transition-transform hover:scale-105 active:scale-95"
      >
        <ChevronRight className="size-5" strokeWidth={2} />
      </button>
      <span className="ml-2 font-sans text-sm font-medium tracking-[0.06em] text-[#0C1013]/70 dark:text-white/85">
        {String(index + 1).padStart(2, "0")} /{" "}
        {String(items.length).padStart(2, "0")}
      </span>
    </div>
  );

  return (
    <section
      id="featured-work"
      aria-labelledby="about-featured-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-12 ${sectionPaddingX.portfolio}`}
      >
        <ScrollReveal>
          <DedicatedSectionHeading
            badge={featuredWork.badge}
            title={featuredWork.title}
            description={featuredWork.description}
            titleId="about-featured-heading"
            stackedTitle
          />
        </ScrollReveal>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: easeOutExpo }}
          className="relative grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-0"
        >
          <div className="relative flex min-h-0 flex-col">
            <div className="relative min-h-[22rem] overflow-hidden rounded-2xl sm:min-h-[26rem] lg:min-h-[32rem] lg:rounded-r-none">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={active.slug}
                  className="absolute inset-0"
                  initial="enter"
                  animate="center"
                  exit="exit"
                  variants={slide}
                  transition={{ duration: 0.45, ease: easeOutExpo }}
                >
                  <Image
                    src={active.imageSrc}
                    alt={active.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-black/20" />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="hidden lg:block">{arrowControls}</div>
          </div>

          <div className="flex flex-col">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.12 }}
              className="relative z-10 flex flex-col justify-center overflow-hidden rounded-2xl border border-zinc-200/90 bg-[#F7F6F2] p-7 shadow-[0_20px_48px_-28px_rgba(12,16,19,0.35)] dark:border-white/10 dark:bg-[#141414] sm:p-9 lg:-ml-10 lg:my-10 lg:rounded-2xl lg:p-10 xl:p-12"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: 0.35, ease: easeOutExpo }}
                >
                  <p className="font-sans text-sm font-semibold tracking-[0.12em] text-[#049B56] dark:text-[#05FF85]">
                    {active.year}
                  </p>
                  <h3 className="mt-3 font-sans text-2xl font-bold tracking-[0.02em] text-[#0C1013] dark:text-white sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-2 font-sans text-base text-[#757472] dark:text-zinc-400">
                    {active.subtitle}
                  </p>
                  <p className="mt-5 font-sans text-base leading-[1.7] tracking-[-0.01em] text-[#555555] dark:text-zinc-400 sm:text-lg">
                    {active.description}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      href={active.href}
                      className="font-sans text-base font-semibold text-[#0C1013] underline decoration-[#05FF85] decoration-2 underline-offset-8 transition-colors hover:text-[#049B56] dark:text-white dark:hover:text-[#05FF85]"
                    >
                      View project
                    </Link>
                    <Link
                      href={featuredWork.allHref}
                      className="font-sans text-base font-medium text-[#757472] transition-colors hover:text-[#0C1013] dark:text-zinc-400 dark:hover:text-white"
                    >
                      {featuredWork.allLabel}
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <div className="lg:hidden">{arrowControls}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
