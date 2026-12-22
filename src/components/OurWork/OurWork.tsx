import Link from "next/link";
import { PROJECTS, SERVICE_PAGE_WORK } from "@/lib/projects";
import { ProjectCards } from "@/components/RelatedProjects/ProjectCards";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { itemListSchema } from "@/lib/seo/schema";

/** "Our work" section on a service page: links to the case studies that fit the service. */
export function OurWork({ path, limit }: { path: string; limit?: number }) {
  const slugs = (SERVICE_PAGE_WORK[path] ?? []).slice(0, limit);
  const projects = slugs.map((s) => PROJECTS.find((p) => p.slug === s)).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));
  if (projects.length === 0) return null;
  return (
    <section aria-labelledby="our-work-heading" className="w-full bg-white dark:bg-[#0a0a0a]">
      <JsonLd data={[itemListSchema("Our work", projects.map((p) => ({ name: p.title, path: `/projects/${p.slug}` })))]} />
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="our-work-heading" className="font-sans text-2xl font-bold text-[#0C1013] sm:text-3xl dark:text-white">
            Our work
          </h2>
          <Link href="/projects" className="font-sans text-sm font-semibold text-[#049B56] underline-offset-4 hover:underline dark:text-[#05FF85]">
            All projects →
          </Link>
        </div>
        <ProjectCards projects={projects} />
      </div>
    </section>
  );
}
