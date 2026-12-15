import Image from "next/image";
import { FINAL_CTA_PHONE } from "@/components/FinalCTA/final-cta-content";

/**
 * Screenshot only (no phone chrome) — fades into the next section.
 */
export function CTAPhone() {
  return (
    <div className="relative z-[1] mx-auto mt-10 mb-[-4.5rem] w-[min(72vw,17.5rem)] sm:mt-12 sm:mb-[-5.5rem] sm:w-[min(58vw,19.5rem)] md:mt-14 md:mb-[-6.5rem] md:w-[21rem] lg:mt-16 lg:mb-[-7rem] lg:w-[22.5rem]">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-10 -bottom-6 top-[40%] rounded-[50%] bg-white/25 blur-2xl dark:bg-white/10"
      />

      <div
        className="relative overflow-hidden rounded-[1.25rem] shadow-[0_28px_80px_rgba(0,0,0,0.4)] sm:rounded-[1.5rem]"
        style={{
          maskImage:
            "linear-gradient(180deg, #000 0%, #000 55%, rgba(0,0,0,0.45) 78%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, #000 0%, #000 55%, rgba(0,0,0,0.45) 78%, transparent 100%)",
        }}
      >
        <Image
          src={FINAL_CTA_PHONE.src}
          alt={FINAL_CTA_PHONE.alt}
          width={FINAL_CTA_PHONE.width}
          height={FINAL_CTA_PHONE.height}
          className="block h-auto w-full"
          sizes="(max-width: 640px) 72vw, (max-width: 1024px) 19.5rem, 22.5rem"
          priority={false}
        />
      </div>
    </div>
  );
}
