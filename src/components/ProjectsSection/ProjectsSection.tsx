"use client";

import Link from "next/link";
import { PROJECTS } from "@/lib/projects";

function ProjectCard({
  slug,
  title,
  subtitle,
  year,
  heroSrc,
  fetchPriority,
}: {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  heroSrc: string;
  fetchPriority?: "high" | "low" | "auto";
}) {
  return (
    <Link
      href={`/projects/${slug}`}
      className="group flex w-full min-w-0 justify-center rounded-xl outline-none transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:scale-[1.008] hover:shadow-[0_14px_44px_-18px_rgba(124,58,237,0.22),0_10px_22px_-12px_rgba(0,0,0,0.12)] focus-visible:ring-2 focus-visible:ring-purple-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-100 dark:hover:shadow-[0_14px_44px_-18px_rgba(124,58,237,0.22),0_10px_22px_-12px_rgba(0,0,0,0.45)] dark:focus-visible:ring-offset-[#0a0a0a]"
    >
      {/* Inline column sized by the image; header uses w-0 min-w-full so it matches card edges */}
      <div className="mx-auto inline-flex max-w-full flex-col gap-4">
        <div className="flex w-0 min-w-full items-start justify-between gap-3 sm:gap-4">
          <div className="min-w-0 flex-1">
            <h2 className="line-clamp-2 break-words font-sans text-xl font-bold text-zinc-950 transition-colors duration-500 ease-out group-hover:text-zinc-800 sm:line-clamp-none sm:text-2xl md:truncate dark:text-white dark:group-hover:text-zinc-50">
              {title}
            </h2>
            <p className="mt-1 line-clamp-2 font-sans text-sm text-zinc-600 transition-colors duration-500 ease-out group-hover:text-zinc-700 dark:text-zinc-400 dark:group-hover:text-zinc-300">
              {subtitle}
            </p>
          </div>
          <span className="shrink-0 font-sans text-xs font-medium uppercase tracking-wide text-zinc-500 transition-colors duration-500 ease-out group-hover:text-zinc-600 dark:group-hover:text-zinc-400 sm:text-sm">
            {year}
          </span>
        </div>
        <div className="relative overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 shadow-inner ring-1 ring-zinc-200/80 transition-[border-color,box-shadow,ring-color] duration-500 ease-out group-hover:border-zinc-300 group-hover:ring-purple-500/20 dark:border-zinc-800/90 dark:bg-zinc-950 dark:ring-white/5 dark:group-hover:border-zinc-600/90 dark:group-hover:ring-purple-500/15">
          {/* Intrinsic-size hero: card border hugs image (no side letterboxing). */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroSrc}
            alt=""
            className="block h-auto max-h-[min(72vw,520px)] w-auto max-w-full object-contain transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
            loading="eager"
            decoding="async"
            fetchPriority={fetchPriority ?? "auto"}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-900/25 via-transparent to-transparent opacity-55 transition-opacity duration-500 ease-out group-hover:opacity-45 dark:from-black/45"
            aria-hidden
          />
        </div>
      </div>
    </Link>
  );
}

export function ProjectsSection() {
  return (
    <section className="w-full border-t border-zinc-200 bg-zinc-100 px-4 py-12 dark:border-zinc-800/50 dark:bg-[#0a0a0a] sm:px-6 md:px-8 md:py-16">
      <div className="w-full">
        <div className="grid grid-cols-1 gap-10 pb-2 pt-1 md:grid-cols-2 md:gap-x-10 md:gap-y-12">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.slug}
              slug={project.slug}
              title={project.title}
              subtitle={project.subtitle}
              year={project.year}
              heroSrc={project.heroSrc}
              fetchPriority={index < 4 ? "high" : "auto"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
