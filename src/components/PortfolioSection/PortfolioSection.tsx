"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { PrimaryCtaLink } from "@/components/PrimaryCtaLink/PrimaryCtaLink";

const PORTFOLIO_LABELS = [
  "SaaS - Website Design",
  "Mobile AI App",
  "Lattice - HR Management Landing Page",
  "AI Platform's Onboarding",
] as const;

function portfolioImageForLabel(label: string): string | null {
  if (label === "SaaS - Website Design") return "/saswebsite.png";
  if (label === "Mobile AI App") return "/mobileai.png";
  if (label === "Lattice - HR Management Landing Page") return "/Lattice.png";
  if (label === "AI Platform's Onboarding") return "/aionboarding.png";
  return null;
}

function PortfolioCard({ label, imageSrc }: { label: string; imageSrc: string | null }) {
  return (
    <Link
      href="/projects"
      className="group block overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg ring-1 ring-zinc-200/80 transition-shadow hover:ring-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-100 dark:border-white/5 dark:bg-zinc-900/80 dark:ring-white/5 dark:hover:ring-white/10 dark:focus-visible:ring-offset-[#0a0a0a]"
    >
      <article>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={label}
              fill
              quality={95}
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
              priority={true}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-zinc-800/80 text-zinc-600">
              <span className="font-sans text-sm">Image placeholder</span>
            </div>
          )}
        </div>
        <div className="flex min-h-[4.25rem] items-center gap-3 border-t border-zinc-200 px-4 py-3.5 sm:gap-4 sm:px-5 sm:py-4 dark:border-white/5">
          <span className="min-w-0 flex-1 font-sans text-sm font-bold leading-snug tracking-tight text-zinc-900 dark:text-white sm:text-base sm:line-clamp-2">
            {label}
          </span>
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-300 bg-zinc-100 text-zinc-500 transition-colors group-hover:border-zinc-400 group-hover:text-zinc-600 dark:border-white/10 dark:bg-zinc-800 dark:group-hover:border-white/20 dark:group-hover:text-zinc-400"
            aria-hidden
          >
            <ArrowIcon />
          </span>
        </div>
      </article>
    </Link>
  );
}

export function PortfolioSection() {
  return (
    <section className="relative w-full bg-zinc-100 px-4 py-16 dark:bg-[#0a0a0a] sm:px-6 md:px-8">
      <div className="mx-auto max-w-[120rem]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.3fr_0.7fr] md:gap-12 lg:gap-16">
          <div>
            <p className="font-sans text-base text-zinc-600 dark:text-zinc-400 sm:text-lg">
              Every product we take on gets scoped from your business problem, not from a template we
              reuse across clients. That is why we quote per project instead of selling packages, and
              why we tell you upfront when a smaller build would serve you better than a larger one.
            </p>
          </div>
          <div>
            <h2 className="font-sans text-2xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-3xl md:text-4xl lg:text-5xl">
              We don&apos;t do cookie cutter solutions.
            </h2>
            <PrimaryCtaLink href="/contact" className="mt-4" variant="compact">
              Schedule a meeting
            </PrimaryCtaLink>
          </div>
        </div>

        <div className="mt-12 space-y-6 lg:mt-16 lg:space-y-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-[0.6fr_0.4fr] lg:gap-8">
            {PORTFOLIO_LABELS.slice(0, 2).map((label) => (
              <PortfolioCard key={label} label={label} imageSrc={portfolioImageForLabel(label)} />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-[0.4fr_0.6fr] lg:gap-8">
            {PORTFOLIO_LABELS.slice(2, 4).map((label) => (
              <PortfolioCard key={label} label={label} imageSrc={portfolioImageForLabel(label)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
