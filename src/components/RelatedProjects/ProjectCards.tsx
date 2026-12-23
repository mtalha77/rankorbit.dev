import Link from "next/link";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from "@/lib/projects";
import { SkeletonImage } from "@/components/motion/SkeletonImage";
import { VelocityTilt } from "@/components/motion/VelocityTilt";

type Project = (typeof PROJECTS)[number];

/** Cards linking to project case studies. */
export function ProjectCards({ projects }: { projects: Project[] }) {
  return (
    <ul className={`mt-6 grid gap-4 ${projects.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
      {projects.map((p) => (
        <li key={p.slug}>
          <VelocityTilt className="h-full">
          <Link
            href={`/projects/${p.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-[#F7F6F2] transition hover:-translate-y-1 hover:border-[#049B56]/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#05FF85]/50"
          >
            <div className="aspect-[16/9] overflow-hidden bg-zinc-200 dark:bg-zinc-900">
              <SkeletonImage src={p.heroSrc} alt={`${p.title} project screenshot`} className="h-full w-full" imgClassName="h-full w-full object-cover group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <p className="font-sans text-base font-semibold text-[#0C1013] dark:text-white">{p.title}</p>
              <p className="font-sans text-sm text-zinc-600 dark:text-zinc-400">{p.subtitle}</p>
              <p className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {(p.categories as ProjectCategory[]).map((c) => (
                  <span key={c} className="rounded-full border border-zinc-300 px-2 py-0.5 font-sans text-[10px] uppercase tracking-wide text-zinc-600 dark:border-white/15 dark:text-zinc-400">
                    {PROJECT_CATEGORIES[c].label}
                  </span>
                ))}
              </p>
              <span className="font-sans text-sm font-semibold text-[#049B56] dark:text-[#05FF85]">Read the case study →</span>
            </div>
          </Link>
          </VelocityTilt>
        </li>
      ))}
    </ul>
  );
}
