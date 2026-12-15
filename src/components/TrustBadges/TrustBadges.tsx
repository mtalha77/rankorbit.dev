"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type Badge = {
  name: string;
  image: string;
  alt: string;
  href?: string;
};

const BADGES: Badge[] = [
  { name: "Facebook Marketing Partner", image: "/FB.png", alt: "Facebook Marketing Partner" },
  { name: "LinkedIn Marketing Solutions", image: "/Linkedin.png", alt: "LinkedIn Marketing Solutions" },
  { name: "Shopify Partner", image: "/Shopify.webp", alt: "Shopify Partner" },
];

const badgeWrapClass =
  "relative block h-8 w-auto max-w-[140px] transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:max-w-none md:h-11 lg:h-12";

function PartnerBadge({ badge, priority }: { badge: Badge; priority: boolean }) {
  const image = (
    <Image
      src={badge.image}
      alt={badge.alt}
      width={200}
      height={60}
      className="h-full w-auto object-contain grayscale opacity-70 transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
      priority={priority}
      unoptimized={badge.image.endsWith(".png")}
    />
  );

  if (badge.href) {
    return (
      <a
        href={badge.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${badge.alt} (opens in new tab)`}
        className={badgeWrapClass}
      >
        {image}
      </a>
    );
  }

  return <div className={badgeWrapClass}>{image}</div>;
}

export function TrustBadges() {
  return (
    <section className="relative w-full border-t border-zinc-200 bg-zinc-50 py-6 dark:border-white/10 dark:bg-black sm:py-10 md:py-16 lg:py-20">
      <div className="absolute left-1/4 top-0 h-[200px] w-[200px] -translate-x-1/2 rounded-full bg-[#4c29cf]/5 blur-[100px]" aria-hidden />
      <div className="absolute bottom-0 right-1/4 h-[200px] w-[200px] translate-x-1/2 rounded-full bg-[#298c74]/5 blur-[100px]" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[120rem] px-4 sm:px-6 md:px-8">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-[auto_1fr] md:items-center md:gap-10 lg:gap-12"
        >
          <div className="shrink-0 text-center md:text-left">
            <h2 className="font-sans text-xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-2xl md:text-3xl">
              Our Partners
            </h2>
            <p className="mt-2 font-sans text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
              Proud to partner with the best in the industry.
            </p>
          </div>
          <div className="grid min-w-0 grid-cols-2 items-center justify-items-center gap-3 sm:flex sm:flex-nowrap sm:justify-center sm:gap-6 md:gap-8">
            {BADGES.map((badge, index) => (
              <motion.div
                key={badge.name}
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.08, ease: "easeOut" }}
                className="group flex shrink-0 items-center justify-center"
              >
                <PartnerBadge badge={badge} priority={index === 0} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
