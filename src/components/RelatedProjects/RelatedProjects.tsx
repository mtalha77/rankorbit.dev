import { getRelatedProjects } from "@/lib/projects";
import { ProjectCards } from "./ProjectCards";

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
        <ProjectCards projects={related} />
      </div>
    </section>
  );
}
