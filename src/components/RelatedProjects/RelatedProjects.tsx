import Link from "next/link";
import { getRelatedProjects, PROJECT_CATEGORIES, type ProjectCategory } from "@/lib/projects";

/** Links to other projects in the same categories, shown at the end of a project page. */
export function RelatedProjects({ slug }: { slug: string }) {
  const related = getRelatedProjects(slug, 3);
  if (related.length === 0) return null;
  return (
    <section aria-labelledby="related-projects-heading" className="w-full border-t border-zinc-200 bg-white dark:border-white/10 dark:bg-[#0a0a0a]">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        <h2 id="related-projects-heading" className="font-sans text-xl font-bold text-[#0C1013] sm:text-2xl dark:text-white">
          Related projects
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {related.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-[#F7F6F2] transition hover:-translate-y-1 hover:border-[#049B56]/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#05FF85]/50"
              >
                <div className="aspect-[16/9] overflow-hidden bg-zinc-200 dark:bg-zinc-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.heroSrc} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" decoding="async" />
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
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
