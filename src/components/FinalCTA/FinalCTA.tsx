import { FINAL_CTA_HEADING } from "@/components/FinalCTA/final-cta-content";
import { LazyCtaVideo } from "@/components/FinalCTA/LazyCtaVideo";
import { sectionPaddingX } from "@/lib/design";

/**
 * Homepage final CTA — video backdrop that blends into the footer.
 * object-cover from md+ so tablets don't letterbox; aspect spacers size the frame.
 * Video mounts only when the section is near the viewport.
 */
export function FinalCTA() {
  return (
    <section
      id="final-cta"
      aria-label={FINAL_CTA_HEADING}
      className="relative w-full max-w-[100vw] overflow-x-clip overflow-y-visible bg-[#143528] md:overflow-hidden dark:bg-[#0B1F16]"
    >
      {/* Full-bleed background video (lazy) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <LazyCtaVideo />
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,34,23,0.38) 0%, rgba(20,53,40,0.28) 42%, rgba(11,34,23,0.42) 100%)",
          }}
        />
        <div
          className="absolute inset-0 hidden dark:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,34,23,0.42) 0%, rgba(20,53,40,0.32) 42%, rgba(11,34,23,0.48) 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-40 dark:opacity-35"
          style={{
            background:
              "radial-gradient(90% 55% at 50% 0%, rgba(27,70,52,0.55) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Phone: match video aspect — no empty green band */}
      <div
        className={`relative z-10 mx-auto w-full max-w-[100rem] md:hidden ${sectionPaddingX.portfolio}`}
        aria-hidden
      >
        <div className="aspect-video w-full" />
      </div>

      {/* md+: shorter frame */}
      <div
        className={`relative z-10 mx-auto hidden w-full max-w-[100rem] md:block ${sectionPaddingX.portfolio}`}
        aria-hidden
      >
        <div className="aspect-[21/9] w-full min-h-[16rem] lg:min-h-[18rem]" />
      </div>

      {/* White / dark blend into footer */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-px z-20 hidden h-[48%] md:block md:max-2xl:h-[56%] dark:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.35) 28%, rgba(255,255,255,0.82) 62%, #FFFFFF 88%, #FFFFFF 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-px z-20 h-[56%] md:hidden dark:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.22) 18%, rgba(255,255,255,0.62) 40%, rgba(255,255,255,0.92) 62%, #FFFFFF 78%, #FFFFFF 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-px z-20 hidden h-[48%] md:max-2xl:h-[56%] dark:block"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.4) 30%, rgba(10,10,10,0.88) 65%, #0a0a0a 90%, #0a0a0a 100%)",
        }}
      />
    </section>
  );
}
