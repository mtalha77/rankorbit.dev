"use client";

import Image from "next/image";

const BRANDS_STRIP_SRC = "/client-logos/brands-strip.png";
const MARQUEE_SEGMENT_COUNT = 4;
const MARQUEE_DURATION_SEC = 40;

function StripSegment({ copyId, duplicate }: { copyId: string; duplicate?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center px-6 sm:px-10"
      aria-hidden={duplicate ? true : undefined}
    >
      <Image
        src={BRANDS_STRIP_SRC}
        alt={duplicate ? "" : "Brands we've built with"}
        width={1400}
        height={200}
        className="h-12 w-auto max-w-none object-contain object-center opacity-90 sm:h-14 md:h-16"
        unoptimized
        priority={copyId === "0"}
      />
    </div>
  );
}

export function ClientLogoStrip() {
  return (
    <section className="relative w-full overflow-hidden border-t border-zinc-200 bg-zinc-950 py-8 dark:border-white/10 sm:py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-zinc-950 to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-zinc-950 to-transparent sm:w-24" />

      <div className="mb-5 px-4 text-center sm:mb-6 sm:px-6">
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">
          Brands we&apos;ve built with
        </p>
      </div>

      <div
        className="flex w-max will-change-transform"
        style={{
          animation: `marquee ${MARQUEE_DURATION_SEC}s linear infinite`,
        }}
      >
        {Array.from({ length: MARQUEE_SEGMENT_COUNT }, (_, i) => (
          <StripSegment key={i} copyId={String(i)} duplicate={i > 0} />
        ))}
      </div>
    </section>
  );
}
