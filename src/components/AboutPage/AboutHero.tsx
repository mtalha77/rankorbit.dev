import { ABOUT_PAGE } from "@/components/AboutPage/content";
import { sectionPaddingX } from "@/lib/design";

/**
 * About hero — blog-matched type scale / family / content column;
 * light field + vertical grid.
 */
export function AboutHero() {
  const { hero } = ABOUT_PAGE;

  return (
    <section
      aria-labelledby="about-page-hero-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-white pt-[5.75rem] pb-14 dark:bg-[#0a0a0a] sm:pt-[6.25rem] sm:pb-16 md:pt-[7rem] md:pb-20"
    >
      {/* Faint vertical rules */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:repeating-linear-gradient(90deg,rgba(0,0,0,0.06)_0_1px,transparent_1px_56px)] dark:[background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.06)_0_1px,transparent_1px_56px)]"
      />

      <div
        className={`relative mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
      >
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center animate-[aboutHeroFade_0.65s_ease-out_both] motion-reduce:animate-none">
          <h1
            id="about-page-hero-heading"
            className="mt-4 max-w-3xl font-sans text-[clamp(2.25rem,5.5vw,3.75rem)] font-bold leading-[1.08] tracking-[0.02em] text-[#0C1013] dark:text-white sm:mt-6 md:mt-8"
          >
            About Us
          </h1>

          <div
            aria-hidden
            className="mt-5 h-1 w-14 rounded-full bg-[#05FF85] sm:mt-6 sm:w-16"
          />

          <p className="mt-5 max-w-2xl whitespace-pre-line font-sans text-base leading-[1.65] tracking-[-0.01em] text-[#757472] dark:text-zinc-400 sm:text-lg md:text-xl">
            {hero.title}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes aboutHeroFade {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
