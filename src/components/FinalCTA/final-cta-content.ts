import { BOOK_HREF } from "@/components/Header/nav-links";
import { CTA_VIDEO_SRC, LOCAL_OPTIMIZED } from "@/lib/media";

/** Homepage final CTA copy — Figma Rank-Dev. */
export const FINAL_CTA_HEADING = "Let's Put a Team on Your Product" as const;

export const FINAL_CTA_SUBTEXT =
  "30 minutes. One call. A tailored team proposal in your inbox the same day." as const;

export const FINAL_CTA_BUTTON_LABEL = "Start Your Project" as const;

export const FINAL_CTA_BUTTON_HREF = BOOK_HREF;

export const FINAL_CTA_PHONE = {
  src: LOCAL_OPTIMIZED.ctaPoster,
  alt: "rankorbit.dev Instagram profile screenshot",
  width: 336,
  height: 665,
} as const;

/** Section background video. */
export const FINAL_CTA_VIDEO = {
  src: CTA_VIDEO_SRC,
  poster: LOCAL_OPTIMIZED.ctaPoster,
} as const;
