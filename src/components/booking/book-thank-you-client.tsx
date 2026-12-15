"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookingTestimonials } from "@/components/booking/booking-testimonials";
import { BookThankYouPanel } from "@/components/booking/book-thank-you-panel";
import { HEADER_PAD_TOP_CLASS } from "@/components/Header/Header";
import { easeOutExpo as easeOut } from "@/lib/design/motion";

export function BookThankYouClient() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={`flex h-dvh flex-col overflow-y-auto bg-white text-[#0C1013] dark:bg-[#0a0a0a] dark:text-white lg:flex-row lg:overflow-hidden ${HEADER_PAD_TOP_CLASS}`}
    >
      <section className="relative flex w-full flex-col items-start bg-[#F7F9F8] px-5 pb-6 pt-4 dark:bg-[#0c0f0e] sm:px-6 sm:pb-7 sm:pt-5 lg:min-w-0 lg:w-[66%] lg:overflow-y-auto lg:px-8 lg:pb-8 lg:pt-6 xl:w-[68%] xl:px-10">
        {!reduceMotion ? (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: easeOut }}
            style={{
              background: [
                "radial-gradient(820px 480px at 50% -8%, rgba(5, 255, 133, 0.2), transparent 58%)",
                "radial-gradient(640px 400px at 50% 110%, rgba(5, 255, 133, 0.08), transparent 55%)",
              ].join(", "),
            }}
          />
        ) : null}

        <div className="relative flex w-full max-w-[900px] flex-1 flex-col items-start">
          <div className="flex w-full flex-1 items-center justify-center py-12 sm:py-16">
            <BookThankYouPanel />
          </div>
        </div>
      </section>

      <div className="hidden min-h-0 w-full lg:block lg:w-[34%] xl:w-[32%]">
        <BookingTestimonials />
      </div>

      <div className="border-t border-[#0C1013]/06 dark:border-white/10 lg:hidden">
        <BookingTestimonials />
      </div>
    </div>
  );
}
