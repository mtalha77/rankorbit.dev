import Image from "next/image";

import { LOCAL_OPTIMIZED } from "@/lib/media";

/** Existing project avatars — optimized WebP for the hero strip. */
const AVATARS = [
  LOCAL_OPTIMIZED.avatar1,
  LOCAL_OPTIMIZED.avatar2,
  LOCAL_OPTIMIZED.avatar4,
  LOCAL_OPTIMIZED.avatar6,
] as const;

function Stars() {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-4 w-4 fill-[#FBB040] sm:h-[18px] sm:w-[18px]"
        >
          <path d="M10 1.5l2.35 4.76 5.25.76-3.8 3.7.9 5.22L10 13.77 5.3 15.94l.9-5.22-3.8-3.7 5.25-.76L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

/**
 * Figma hero social proof — avatars left, rating + trusted copy right.
 */
export function HeroSocialProof() {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <div className="flex items-center">
        {AVATARS.map((src, index) => (
          <span
            key={src}
            className="relative inline-flex size-9 overflow-hidden rounded-full border-2 border-[#0a0a0a] bg-zinc-800 sm:size-10 md:size-11"
            style={{
              marginLeft: index === 0 ? 0 : -10,
              zIndex: AVATARS.length - index,
            }}
          >
            <Image
              src={src}
              alt="" aria-hidden
              width={44}
              height={44}
              className="size-full object-cover"
            />
          </span>
        ))}
      </div>

      <div className="flex flex-col items-start gap-0.5">
        <div className="flex items-center gap-1.5">
          <span className="font-sans text-[16px] font-semibold tracking-[-0.01em] text-white sm:text-[18px]">
            5.0
          </span>
          <Stars />
        </div>
        <p className="font-sans text-[14px] font-medium tracking-[-0.01em] text-white/75 sm:text-[15px] md:text-[16px]">
          5-star rating on Clutch
        </p>
      </div>
    </div>
  );
}
