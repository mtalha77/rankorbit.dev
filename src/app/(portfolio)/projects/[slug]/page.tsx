import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer/Footer";
import { ProjectHeroWithPdf } from "@/components/ProjectHeroWithPdf/ProjectHeroWithPdf";
import { getPrevNextSlugs, getProjectBySlug, PROJECTS, PROJECT_CATEGORIES, projectPdf, type ProjectCategory } from "@/lib/projects";
import { getCaseStudy } from "@/lib/case-studies";
import { CaseStudyStory } from "@/components/CaseStudyStory/CaseStudyStory";
import { DeviceShowcase } from "@/components/CaseStudyStory/DeviceShowcase";
import { RelatedProjects } from "@/components/RelatedProjects/RelatedProjects";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { canonical } from "@/lib/seo/metadata";
import { breadcrumbSchema, caseStudySchema } from "@/lib/seo/schema";

type Props = { params: Promise<{ slug: string }> };

function MetaRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <div
      className={`flex flex-col gap-1 py-3 font-sans text-sm sm:flex-row sm:items-start sm:justify-between sm:gap-6 ${
        last ? "" : "border-b border-zinc-200 dark:border-zinc-800/50"
      }`}
    >
      <span className="shrink-0 text-zinc-500">{label}</span>
      <span className="min-w-0 break-words text-zinc-900 dark:text-white sm:max-w-[min(100%,20rem)] sm:text-right lg:max-w-[min(100%,14rem)] xl:max-w-none">
        {value}
      </span>
    </div>
  );
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project | Rank Orbit Dev" };
  return {
    title: project.metaTitle,
    description: project.metaDescription,
    alternates: canonical(`/projects/${project.slug}`),
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getPrevNextSlugs(slug);
  const heroSrc = project.heroSrc;
  const pdfSrc = projectPdf(project);
  const study = getCaseStudy(project.slug);

  return (
    <>
      <JsonLd
        data={[
          caseStudySchema({
            path: `/projects/${project.slug}`,
            headline: project.metaTitle.replace(/ \| Rank Orbit Dev$/, ""),
            description: project.metaDescription,
            image: study?.showcase[0]?.src ?? study?.phones?.[0]?.src ?? heroSrc,
            client: project.client,
            clientUrl: study?.glance.find((g) => g.href && !g.href.includes("clutch"))?.href,
            keywords: (project.categories as ProjectCategory[]).map((c) => PROJECT_CATEGORIES[c].label),
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.title, path: `/projects/${project.slug}` },
          ]),
        ]}
      />
      {/* Desktop: hero fixed in pane; only left column scrolls. Mobile: col-reverse, whole area scrolls in SmoothScroll. */}
      <div className="flex min-h-0 flex-col-reverse pt-[4.5rem] sm:pt-[4.75rem] lg:min-h-[calc(100svh-5rem)] lg:flex-row lg:pt-20">
        <aside className="z-10 flex w-full shrink-0 flex-col border-t border-zinc-200 bg-zinc-100 px-3 py-5 dark:border-zinc-800/50 dark:bg-[#0a0a0a] sm:px-6 sm:py-7 lg:min-h-0 lg:w-[380px] lg:shrink-0 lg:overflow-y-auto lg:overscroll-contain lg:border-t-0 lg:border-r lg:border-zinc-200 lg:px-8 dark:lg:border-zinc-800/50 xl:w-[420px]">
          <div className="flex min-h-0 flex-col gap-5 sm:gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2">
                <h1 className="min-w-0 max-w-full break-words font-sans text-base font-bold uppercase leading-snug tracking-tight text-zinc-950 dark:text-white sm:text-lg md:text-xl lg:text-2xl xl:text-[1.65rem]">
                  {project.title}
                </h1>
                <span className="inline-flex w-fit shrink-0 rounded-full border border-zinc-400 bg-zinc-200/80 px-2.5 py-1 font-sans text-[10px] uppercase tracking-wide text-zinc-800 sm:px-3 sm:py-1 sm:text-xs dark:border-zinc-600 dark:bg-zinc-900/80 dark:text-white">
                  {project.year}
                </span>
              </div>
              <p className="font-sans text-sm leading-snug text-zinc-600 dark:text-zinc-400">{project.subtitle}</p>
              <ul className="flex flex-wrap gap-1.5" aria-label="Categories">
                {(project.categories as ProjectCategory[]).map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-zinc-300 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wide text-zinc-600 dark:border-zinc-700 dark:text-zinc-400"
                  >
                    {PROJECT_CATEGORIES[c].label}
                  </li>
                ))}
              </ul>
            </div>
            <p className="max-w-prose font-sans text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{project.description}</p>
            <div className="space-y-0 border-t border-zinc-200 pt-5 dark:border-zinc-800/50 sm:pt-6 lg:mt-auto">
              <MetaRow label="Role" value={project.role} />
              <MetaRow label="Client" value={project.client} />
              <MetaRow label="Agency" value={project.agency} last />
            </div>
          </div>
        </aside>

        <div className="min-h-0 w-full min-w-0 flex-none pb-4 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-hidden lg:pb-28 lg:pt-7 xl:pt-8">
          <div className="flex w-full flex-1 items-center justify-center overflow-hidden px-2 pt-4 sm:px-4 sm:pt-5 lg:min-h-0 lg:px-6 lg:pt-4 lg:pb-2">
            {study && (study.showcase.length > 0 || (study.phones?.length ?? 0) > 0) ? (
              <div className="flex w-full flex-col items-center">
                <DeviceShowcase desktop={study.showcase[0]} phones={study.phones} />
                <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                  <a
                    href="#case-study-heading"
                    className="rounded-full border border-zinc-300 bg-white/70 px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-widest text-zinc-800 backdrop-blur transition hover:border-[#049B56] hover:text-[#049B56] dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-[#05FF85] dark:hover:text-[#05FF85]"
                  >
                    Read the case study ↓
                  </a>
                  {pdfSrc ? (
                    <a
                      href={pdfSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-zinc-300 px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-widest text-zinc-600 transition hover:border-[#049B56] hover:text-[#049B56] dark:border-white/15 dark:text-zinc-300 dark:hover:border-[#05FF85] dark:hover:text-[#05FF85]"
                    >
                      Open PDF
                    </a>
                  ) : null}
                </div>
              </div>
            ) : (
              <ProjectHeroWithPdf heroSrc={heroSrc} pdfSrc={pdfSrc} projectTitle={project.title} />
            )}
          </div>
        </div>
      </div>

      {study ? <CaseStudyStory study={study} slug={project.slug} /> : null}

      <RelatedProjects slug={project.slug} />

      {/* Mobile: in-flow so it doesn’t float over meta. lg+: fixed bottom pill. */}
      <nav
        aria-label="Project navigation"
        className="relative z-30 mx-auto mb-6 mt-2 flex w-fit items-center gap-3 rounded-full border border-zinc-300 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-900/95 sm:mb-8 sm:gap-4 sm:px-5 sm:py-3 lg:fixed lg:bottom-24 lg:left-1/2 lg:mb-0 lg:mt-0 lg:-translate-x-1/2"
      >
        {prev ? (
          <Link
            href={`/projects/${prev}`}
            className="font-sans text-sm text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            aria-label="Previous project"
          >
            ←
          </Link>
        ) : (
          <span className="font-sans text-sm text-zinc-400 dark:text-zinc-600" aria-hidden>←</span>
        )}
        <Link
          href="/projects"
          className="font-sans text-sm font-medium uppercase tracking-wide text-zinc-900 dark:text-white"
        >
          All Projects
        </Link>
        {next ? (
          <Link
            href={`/projects/${next}`}
            className="font-sans text-sm text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            aria-label="Next project"
          >
            →
          </Link>
        ) : (
          <span className="font-sans text-sm text-zinc-400 dark:text-zinc-600" aria-hidden>→</span>
        )}
      </nav>

      <Footer />
    </>
  );
}
