"use client";

import { motion } from "framer-motion";

export function ModelsHero() {
  return (
    <section className="relative w-full overflow-hidden bg-zinc-100 px-4 pt-[5.75rem] pb-10 dark:bg-[#0a0a0a] sm:px-6 sm:pt-[6.25rem] sm:pb-14 md:px-8 md:pt-[7rem] md:pb-16">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-[-180px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-purple/10 blur-[120px]" />
        <div className="absolute right-[-140px] top-[40%] h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_20%,rgba(255,255,255,0.06),transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-[120rem]">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="font-sans text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Engagement Models
          </p>
          <h1 className="mt-3 font-sans text-3xl font-bold uppercase leading-[1.05] tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Four ways to work with us. Pick the one that fits.
          </h1>
          <p className="mt-4 font-sans text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            Some clients need one product built to a fixed price. Others need a team that stays. This
            page sets out exactly what each option costs you in commitment, what you get, and who it
            suits, so you can decide before you speak to us.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

