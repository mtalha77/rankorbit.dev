"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  BOOKING_TESTIMONIALS,
  type BookingTestimonial,
} from "@/lib/booking-testimonials";

const INTERVAL_MS = 5500;

function TestimonialCard({ item }: { item: BookingTestimonial }) {
  return (
    <figure className="w-full max-w-[320px] rounded-[24px] bg-white p-6 shadow-[0_24px_60px_-28px_rgba(12,16,19,0.28)] dark:bg-[#141414] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)] sm:max-w-[340px] sm:p-7">
      <span
        aria-hidden
        className="font-heading text-[56px] leading-none font-black text-[#05FF85]"
      >
        “
      </span>
      <blockquote className="-mt-3 text-[15px] leading-[1.5] font-medium text-[#0C1013] dark:text-zinc-100 sm:text-[16px]">
        {item.quote}
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-3 border-t border-[#0C1013]/08 pt-5 dark:border-white/10">
        <Image
          src={item.avatar}
          alt="" aria-hidden
          width={96}
          height={96}
          className="size-11 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <p className="font-heading text-[15px] leading-tight font-bold tracking-[-0.02em] text-[#0C1013] dark:text-white">
            {item.name}
          </p>
          <p className="mt-0.5 text-[13px] font-medium text-[#555555] dark:text-zinc-400">
            {item.role}
          </p>
        </div>
        {item.logo ? (
          <Image
            src={item.logo}
            alt={item.logoAlt || ""}
            width={120}
            height={40}
            className={`ml-auto shrink-0 ${item.logoClassName || "h-6 w-auto object-contain"}`}
          />
        ) : null}
      </figcaption>
    </figure>
  );
}

export function BookingTestimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || BOOKING_TESTIMONIALS.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % BOOKING_TESTIMONIALS.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const item = BOOKING_TESTIMONIALS[active] ?? BOOKING_TESTIMONIALS[0];

  return (
    <aside
      className="relative flex h-full min-h-[320px] flex-col items-center justify-center bg-[#EEF1F0] px-5 py-12 dark:bg-[#111] sm:px-6 lg:min-h-0 lg:px-7"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Client testimonials"
    >
      <div className="relative flex min-h-[280px] w-full items-center justify-center sm:min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute inset-x-0 flex justify-center"
          >
            <TestimonialCard item={item} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className="mt-8 flex items-center gap-2"
        role="tablist"
        aria-label="Testimonial slides"
      >
        {BOOKING_TESTIMONIALS.map((entry, index) => {
          const selected = index === active;
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-label={`Show testimonial from ${entry.name}`}
              onClick={() => setActive(index)}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                selected
                  ? "w-6 bg-[#0C1013] dark:bg-white"
                  : "w-2 bg-[#0C1013]/25 hover:bg-[#0C1013]/45 dark:bg-white/25 dark:hover:bg-white/45"
              }`}
            />
          );
        })}
      </div>
    </aside>
  );
}
