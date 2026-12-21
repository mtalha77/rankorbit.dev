"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from "@/lib/projects";
import { getCaseStudy } from "@/lib/case-studies";
import { DeviceShowcase } from "@/components/CaseStudyStory/DeviceShowcase";
import { SkeletonImage } from "@/components/motion/SkeletonImage";
import { VelocityTilt } from "@/components/motion/VelocityTilt";

type Project = (typeof PROJECTS)[number];

function CategoryTags({ categories }: { categories: ProjectCategory[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Categories">
      {categories.map((c) => (
        <li
          key={c}
          className="rounded-full border border-zinc-300 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wide text-zinc-600 dark:border-zinc-700 dark:text-zinc-400"
        >
          {PROJECT_CATEGORIES[c].label}
        </li>
      ))}
    </ul>
  );
}

/** A project card: 3D device scene for case studies, the project image for the rest, with a short overview. */
function ProjectCard({ project, priority }: { project: Project; priority: boolean }) {
  const study = getCaseStudy(project.slug);
  const hasDevices = Boolean(study && (study.showcase.length > 0 || (study.phones?.length ?? 0) > 0));
  const stat = study?.stats[0];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white outline-none transition duration-500 ease-out hover:-translate-y-1 hover:border-[#049B56]/40 hover:shadow-[0_24px_60px_-30px_rgba(4,155,86,0.45)] focus-visible:ring-2 focus-visible:ring-[#049B56]/60 dark:border-zinc-800 dark:bg-[#111] dark:hover:border-[#05FF85]/40"
    >
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[radial-gradient(120%_90%_at_50%_100%,#e9f7ef_0%,#f4f4f5_55%)] dark:bg-[radial-gradient(120%_90%_at_50%_100%,#0f2a1d_0%,#0d0d0d_60%)]">
        {hasDevices && study ? (
          <div className="w-[92%]">
            <DeviceShowcase desktop={study.showcase[0]} phones={study.phones} variant="card" />
          </div>
        ) : (
          <div className="w-[84%] [perspective:1600px]">
            <SkeletonImage
              src={project.heroSrc}
              alt={`${project.title} project preview`}
              className="rounded-xl shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] ring-1 ring-black/5 transition duration-700 ease-out [transform:rotateX(8deg)_rotateY(-10deg)] group-hover:[transform:rotateX(2deg)_rotateY(-3deg)]"
              imgClassName="block h-auto w-full"
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
            />
          </div>
        )}
        {study ? (
          <span className="absolute top-4 left-4 rounded-full bg-[#0C1013] px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-widest text-[#05FF85]">
            Case study
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-sans text-xl font-bold text-zinc-950 sm:text-2xl dark:text-white">{project.title}</h2>
            <p className="mt-1 font-sans text-sm text-zinc-500 dark:text-zinc-400">{project.subtitle}</p>
          </div>
          <span className="shrink-0 font-sans text-xs font-medium uppercase tracking-wide text-zinc-500">{project.year}</span>
        </div>
        <p className="line-clamp-3 font-sans text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">{project.description}</p>
        {stat ? (
          <p className="flex items-baseline gap-2 font-sans">
            <span className="text-2xl font-bold text-[#049B56] dark:text-[#05FF85]">{stat.value}</span>
            <span className="text-sm text-zinc-600 dark:text-zinc-400">{stat.label}</span>
          </p>
        ) : null}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-2">
          <CategoryTags categories={project.categories as ProjectCategory[]} />
          <span className="font-sans text-sm font-semibold text-[#049B56] transition group-hover:translate-x-0.5 dark:text-[#05FF85]">
            {study ? "Read the case study →" : "View project →"}
          </span>
        </div>
      </div>
    </Link>
  );
}

export function ProjectsSection() {
  const [active, setActive] = useState<ProjectCategory | "all">("all");

  const counts = useMemo(() => {
    const c = new Map<ProjectCategory, number>();
    for (const p of PROJECTS) for (const cat of p.categories as ProjectCategory[]) c.set(cat, (c.get(cat) ?? 0) + 1);
    return c;
  }, []);

  const shown = active === "all" ? PROJECTS : PROJECTS.filter((p) => (p.categories as ProjectCategory[]).includes(active));

  const chip = (selected: boolean) =>
    `relative rounded-full border px-4 py-1.5 font-sans text-sm font-medium transition-colors duration-300 ${
      selected
        ? "border-transparent text-white dark:text-[#0a0a0a]"
        : "border-zinc-300 text-zinc-700 hover:border-[#049B56] hover:text-[#049B56] dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-[#05FF85] dark:hover:text-[#05FF85]"
    }`;

  // Tab pill glide: the selected background slides between filters.
  const pill = (selected: boolean) =>
    selected ? (
      <motion.span
        layoutId="projects-filter-pill"
        aria-hidden
        className="absolute inset-0 -z-0 rounded-full bg-[#0C1013] dark:bg-[#05FF85]"
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
      />
    ) : null;

  return (
    <section className="w-full border-t border-zinc-200 bg-zinc-100 px-4 py-12 dark:border-zinc-800/50 dark:bg-[#0a0a0a] sm:px-6 md:px-8 md:py-16">
      <div className="mx-auto w-full max-w-7xl">
        <LayoutGroup id="projects-filter">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={active === "all"} onClick={() => setActive("all")} className={chip(active === "all")}>
            {pill(active === "all")}
            <span className="relative">All <span className="opacity-60">{PROJECTS.length}</span></span>
          </button>
          {(Object.keys(PROJECT_CATEGORIES) as ProjectCategory[])
            .filter((c) => counts.get(c))
            .map((c) => (
              <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)} className={chip(active === c)}>
                {pill(active === c)}
                <span className="relative">
                  {PROJECT_CATEGORIES[c].label} <span className="opacity-60">{counts.get(c)}</span>
                </span>
              </button>
            ))}
        </div>
        </LayoutGroup>

        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {shown.map((project, index) => (
            <li key={project.slug}>
              <VelocityTilt className="h-full" max={6}>
                <ProjectCard project={project} priority={index < 2} />
              </VelocityTilt>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
