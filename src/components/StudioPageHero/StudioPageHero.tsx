import Image from "next/image";
import Link from "next/link";
import { sectionPaddingX } from "@/lib/design";

export type StudioPageHeroCta = {
  label: string;
  href: string;
};

export type StudioPageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCta: StudioPageHeroCta;
  secondaryCta?: StudioPageHeroCta;
  /** Optional line under subtitle (e.g. last updated). */
  meta?: string;
  /** Stable id for the h1. */
  titleId: string;
  /** Soft visual accent — same family, slight variation per page. */
  accent?: "about" | "blog" | "scope" | "legal";
  /** Optional background photo (About / Scope). */
  imageSrc?: string;
  /** Content alignment — About / Scope use center. */
  align?: "left" | "center";
};

/**
 * Editorial studio hero for content / utility pages (About, Blog, Scope).
 * Deliberately not the service full-bleed photo pattern — compact, readable,
 * brand surface with light atmosphere.
 */
export function StudioPageHero({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  meta,
  titleId,
  accent = "about",
  imageSrc,
  align = "left",
}: StudioPageHeroProps) {
  const centered = align === "center";
  const onPhoto = Boolean(imageSrc);
  const washClass =
    accent === "blog"
      ? "right-[-12%] top-[-20%] size-[28rem] sm:size-[34rem]"
      : accent === "scope"
        ? "left-[-8%] bottom-[-30%] size-[26rem] sm:size-[32rem]"
        : accent === "legal"
          ? "left-[-10%] top-[-25%] size-[24rem] sm:size-[30rem]"
          : "right-[-18%] bottom-[-28%] size-[30rem] sm:size-[36rem]";

  return (
    <section
      aria-labelledby={titleId}
      className={`relative w-full max-w-[100vw] overflow-hidden pt-[5.75rem] pb-14 sm:pt-[6.25rem] sm:pb-16 md:pt-[7rem] md:pb-20 ${
        onPhoto ? "bg-[#0a0a0a]" : "bg-white dark:bg-[#0a0a0a]"
      }`}
    >
      {/* Atmosphere — optional photo + soft brand wash + hairline grid */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {imageSrc ? (
          <>
            <Image
              src={imageSrc}
              alt="" aria-hidden
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_30%]"
            />
            <div className="absolute inset-0 bg-[#0a0a0a]/48" />
          </>
        ) : null}
        <div
          className={`absolute rounded-full blur-3xl ${washClass} ${
            onPhoto
              ? "bg-[#05FF85]/06"
              : "bg-[#05FF85]/20 dark:bg-[#05FF85]/12"
          }`}
        />
        <div
          className={`absolute inset-0 [background-size:48px_48px] ${
            onPhoto
              ? "opacity-[0.2] [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)]"
              : "opacity-[0.35] dark:opacity-[0.2] [background-image:linear-gradient(rgba(12,16,19,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(12,16,19,0.04)_1px,transparent_1px)] dark:[background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)]"
          }`}
        />
        <div
          className={`absolute inset-x-0 bottom-0 h-px ${
            onPhoto ? "bg-white/10" : "bg-zinc-200/90 dark:bg-white/10"
          }`}
        />
      </div>

      <div
        className={`relative mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
      >
        <div
          className={`max-w-3xl animate-[studioHeroFadeUp_0.65s_ease-out_both] motion-reduce:animate-none ${
            centered
              ? "mx-auto flex flex-col items-center text-center"
              : ""
          }`}
        >
          {eyebrow ? (
            <p
              className={`inline-flex h-8 items-center gap-2 rounded-full border px-5 font-sans text-sm font-medium leading-none tracking-[-0.01em] sm:h-9 sm:px-6 sm:text-base ${
                onPhoto
                  ? "border-white/25 bg-white/[0.06] text-white"
                  : "border-zinc-300/90 bg-white/70 text-[#22211F] dark:border-white/25 dark:bg-white/[0.06] dark:text-white"
              }`}
            >
              <span
                className="size-1.5 shrink-0 rounded-full bg-[#05FF85] sm:size-2"
                aria-hidden
              />
              {eyebrow}
            </p>
          ) : null}

          <h1
            id={titleId}
            className={`max-w-3xl font-sans text-[clamp(2.25rem,5.5vw,3.75rem)] font-bold leading-[1.08] tracking-[0.02em] ${
              onPhoto ? "text-white" : "text-[#0C1013] dark:text-white"
            } ${eyebrow ? "mt-6 sm:mt-7" : "mt-4 sm:mt-6 md:mt-8"}`}
          >
            {title}
          </h1>

          <div
            aria-hidden
            className="mt-5 h-1 w-14 rounded-full bg-[#05FF85] sm:mt-6 sm:w-16"
          />

          <p
            className={`mt-5 max-w-2xl font-sans text-base leading-[1.65] tracking-[-0.01em] sm:text-lg md:text-xl ${
              onPhoto
                ? "text-white/75"
                : "text-[#757472] dark:text-zinc-400"
            }`}
          >
            {subtitle}
          </p>

          {meta ? (
            <p
              className={`mt-4 font-sans text-sm tracking-[-0.01em] ${
                onPhoto
                  ? "text-white/55"
                  : "text-[#94928E] dark:text-zinc-500"
              }`}
            >
              {meta}
            </p>
          ) : null}

          <div
            className={`mt-8 flex w-full flex-col items-center gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4 ${
              centered ? "sm:justify-center" : "sm:justify-start"
            }`}
          >
            <Link
              href={primaryCta.href}
              className="cssbuttons-io inline-flex h-12 w-full max-w-[300px] items-center justify-center px-7 text-[16px] font-semibold leading-none tracking-[-0.01em] sm:h-14 sm:w-auto sm:min-w-[168px] sm:px-8 sm:text-[17px]"
            >
              <span>{primaryCta.label}</span>
            </Link>
            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className={`inline-flex h-12 w-full max-w-[300px] items-center justify-center rounded-full border px-7 text-[16px] font-medium tracking-[-0.01em] transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 sm:h-14 sm:w-auto sm:min-w-[168px] sm:px-8 sm:text-[17px] ${
                  onPhoto
                    ? "border-white/35 bg-white/10 text-white backdrop-blur-sm hover:border-white/55 hover:bg-white/15"
                    : "border-zinc-300 bg-white text-[#22211F] hover:border-[#049B56]/45 dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:border-[#05FF85]/50"
                }`}
              >
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes studioHeroFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
