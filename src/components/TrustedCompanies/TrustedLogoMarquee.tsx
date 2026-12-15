"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { TrustedLogoItem } from "@/components/TrustedCompanies/TrustedLogoItem";
import type { TrustedLogo } from "@/components/TrustedCompanies/trusted-logos";

type Direction = "left" | "right";

type TrustedLogoMarqueeProps = {
  logos: readonly TrustedLogo[];
  direction: Direction;
  /** Seconds for one full loop of one segment */
  durationSec?: number;
};

function MarqueeSegment({
  logos,
  copyId,
  duplicate,
  segmentRef,
}: {
  logos: readonly TrustedLogo[];
  copyId: string;
  duplicate?: boolean;
  segmentRef?: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={segmentRef}
      className="flex h-24 shrink-0 items-center sm:h-28 md:h-32"
      aria-hidden={duplicate ? true : undefined}
    >
      {logos.map((logo, index) => (
        <TrustedLogoItem
          key={`${logo.id}-${copyId}-${index}`}
          logo={logo}
        />
      ))}
    </div>
  );
}

/**
 * Seamless horizontal logo strip.
 * Measures the first segment in px and animates exactly that distance
 * so the loop never jumps mid-track.
 */
export function TrustedLogoMarquee({
  logos,
  direction,
  durationSec = 36,
}: TrustedLogoMarqueeProps) {
  const firstRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  // Repeat logos inside each half so the track is always wider than the viewport.
  const sequence = useMemo(() => {
    if (logos.length === 0) return [];
    const minItems = 10;
    const copies = Math.max(2, Math.ceil(minItems / logos.length));
    return Array.from({ length: copies }, () => logos).flat();
  }, [logos]);

  useEffect(() => {
    const el = firstRef.current;
    if (!el) return;

    const update = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) setDistance(width);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);

    // Re-measure after images settle
    const images = el.querySelectorAll("img");
    images.forEach((img) => {
      if (!img.complete) img.addEventListener("load", update, { once: true });
    });

    return () => ro.disconnect();
  }, [sequence]);

  if (sequence.length === 0) return null;

  const animationName =
    direction === "left" ? "trusted-marquee" : "trusted-marquee-reverse";

  return (
    <div className="relative w-full overflow-hidden dark:bg-[#3a3a3a]">
      <div
        className="flex w-max will-change-transform motion-reduce:animate-none"
        style={
          {
            "--marquee-distance": distance > 0 ? `${distance}px` : "50%",
            animation:
              distance > 0
                ? `${animationName} ${durationSec}s linear infinite`
                : undefined,
          } as CSSProperties
        }
      >
        <MarqueeSegment
          logos={sequence}
          copyId="a"
          segmentRef={firstRef}
        />
        <MarqueeSegment logos={sequence} copyId="b" duplicate />
      </div>
    </div>
  );
}
