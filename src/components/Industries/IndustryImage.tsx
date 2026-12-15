"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { IndustryRow } from "@/components/Industries/industries-content";
import { industryMotion } from "@/components/Industries/industry-motion";
import { radius } from "@/lib/design";

type IndustryImageProps = {
  industries: readonly IndustryRow[];
  activeIndex: number;
};

/**
 * Image plate rises into the center slot; previous plate exits upward.
 * Clipped to the card so travel cannot spill into the rest of the page.
 */
export function IndustryImage({ industries, activeIndex }: IndustryImageProps) {
  const active = industries[activeIndex] ?? industries[0];

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden ${radius.card24Class}`}
      aria-label={
        active
          ? `${active.leftLabel}: ${active.description}`
          : "Industry image"
      }
    >
      {industries.map((industry, index) => {
        const isActive = index === activeIndex;
        const offscreenY =
          index < activeIndex
            ? `-${industryMotion.imageScreenTravelVh}%`
            : `${industryMotion.imageScreenTravelVh}%`;

        return (
          <motion.div
            key={industry.id}
            className="absolute inset-0 overflow-hidden bg-zinc-200 shadow-[0_12px_40px_rgba(12,16,19,0.10)] dark:bg-zinc-800 dark:shadow-none"
            initial={
              index === 0
                ? false
                : { y: `${industryMotion.imageScreenTravelVh}%` }
            }
            animate={{
              y: isActive ? 0 : offscreenY,
              zIndex: isActive ? 2 : 1,
            }}
            transition={{
              y: {
                duration: industryMotion.imageDuration,
                ease: industryMotion.imageEase,
              },
              zIndex: { duration: 0 },
            }}
          >
            <Image
              src={industry.imageSrc}
              alt={industry.imageAlt}
              fill
              sizes="(max-width: 768px) 92vw, 50vw"
              className="object-cover"
              style={{
                objectPosition: industry.imagePosition ?? "center center",
              }}
              priority={index === 0}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
