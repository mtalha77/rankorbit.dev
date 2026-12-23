"use client";

import Image from "next/image";
import Link from "next/link";
import { Magnetic } from "@/components/motion/Magnetic";
import { useServiceSectionData } from "@/components/DedicatedTeam/ServiceSubPage/ServiceContentContext";
import { resolveHeroImage } from "@/components/DedicatedTeam/hero-images";
import { sectionPaddingX } from "@/lib/design";

/** Dedicated-style full-bleed hero — data from ServiceSubPage content. */
export function SubHero() {
  const { hero, slug } = useServiceSectionData();
  const headingId = `${slug}-hero-heading`;
  const heroImage = resolveHeroImage(slug);

  return (
    <section
      aria-labelledby={headingId}
      className="relative flex min-h-[min(88vh,52rem)] w-full max-w-[100vw] items-end overflow-hidden pt-[5.75rem] pb-20 sm:min-h-[min(90vh,56rem)] sm:pt-[6.25rem] sm:pb-24 md:min-h-[min(92vh,60rem)] md:pt-[7rem] md:pb-28"
    >
      <div className="absolute inset-0" aria-hidden>
        <Image
          src={heroImage}
          alt="" aria-hidden
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/35" />
      </div>

      <div
        className={`relative mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
      >
        <div className="max-w-4xl animate-[subHeroFadeUp_0.7s_ease-out_both] motion-reduce:animate-none">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Link
              href="/dedicated-development-team"
              className="font-sans text-sm font-medium text-white/70 transition-colors hover:text-[#05FF85]"
            >
              Dedicated Team →
            </Link>
          </div>

          <h1
            id={headingId}
            className="max-w-4xl font-sans text-3xl font-bold leading-[1.1] tracking-[0.04em] text-white sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {hero.title}
          </h1>
          <div
            aria-hidden
            className="mt-5 h-1 w-16 rounded-full bg-[#05FF85] sm:mt-6 sm:w-20"
          />
          <p className="mt-5 max-w-2xl font-sans text-base leading-[1.65] tracking-[-0.01em] text-white/75 sm:text-lg md:text-xl">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex w-full flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:justify-start sm:gap-4">
            <Magnetic className="w-full max-w-[300px] justify-center sm:w-auto">
              <Link
                href={hero.primaryCta.href}
                className="cssbuttons-io inline-flex h-12 w-full max-w-[300px] items-center justify-center px-7 text-[16px] leading-none font-semibold tracking-[-0.01em] shadow-[0_8px_20px_rgba(5,0,21,0.3),inset_0_1px_1px_rgba(255,255,255,.16),inset_0_-2px_6px_rgba(0,0,0,.22)] sm:h-14 sm:w-auto sm:min-w-[180px] sm:px-9 sm:text-[18px]"
              >
                <span>{hero.primaryCta.label}</span>
              </Link>
            </Magnetic>
            <Link
              href={hero.secondaryCta.href}
              className="inline-flex h-12 w-full max-w-[300px] items-center justify-center rounded-full border border-white/35 bg-white/10 px-7 text-[16px] font-medium tracking-[-0.01em] text-white backdrop-blur-sm transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/15 sm:h-14 sm:w-auto sm:min-w-[180px] sm:px-9 sm:text-[18px]"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes subHeroFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
