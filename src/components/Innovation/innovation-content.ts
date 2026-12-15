/**
 * Stacked display words for homepage Innovation section (Figma Rank-Dev).
 * Scroll-reveal images are served from Cloudinary.
 */

import { INNOVATION_IMAGES } from "@/lib/media";

export const INNOVATION_WORDS = [
  {
    label: "INNOVATION",
    tone: "ink" as const,
    imageSrc: INNOVATION_IMAGES.innovation,
    imageSide: "left" as const,
  },
  {
    label: "TECHNOLOGY",
    tone: "accent" as const,
    imageSrc: INNOVATION_IMAGES.technology,
    imageSide: "right" as const,
  },
  {
    label: "DEVELOPMENT",
    tone: "ink" as const,
    imageSrc: INNOVATION_IMAGES.development,
    imageSide: "left" as const,
  },
  {
    label: "GROWTH",
    tone: "accent" as const,
    imageSrc: INNOVATION_IMAGES.growth,
    imageSide: "right" as const,
  },
] as const;
