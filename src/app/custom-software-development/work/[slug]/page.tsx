import type { Metadata } from "next";
import Link from "next/link";
import { NOINDEX } from "@/lib/seo/metadata";
import { notFound } from "next/navigation";
import { getProjectBySlug, PROJECTS, projectPdf } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.filter((project) => project.mediaFolder).map((project) => ({ slug: project.slug }));
}

/**
 * PDF viewer for a case study. The case study's own page is /projects/[slug],
 * so this viewer stays out of search results to avoid a second copy.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  return {
    title: project ? `${project.title} Case Study (PDF) | Rank Orbit Dev` : "Case Study | Rank Orbit Dev",
    robots: NOINDEX,
  };
}

export default async function ProjectPdfPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const pdfSrc = projectPdf(project);
  if (!pdfSrc) notFound();

  return (
    <main className="flex h-dvh flex-col bg-[#0C1013] text-white">
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
        <Link
          href="/custom-software-development#services"
          className="inline-flex items-center gap-2 text-[14px] font-medium text-white/85 transition hover:text-[#05FF85]"
        >
          <svg viewBox="0 0 20 20" className="size-4" aria-hidden>
            <path
              d="M16 10H4M8.5 5.5 4 10l4.5 4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back
        </Link>
        <p className="min-w-0 truncate text-center text-[14px] font-semibold">
          {project.title}
          <span className="ml-2 font-medium text-white/50">Case study · PDF</span>
        </p>
        <a
          href={pdfSrc}
          download
          className="shrink-0 text-[13px] font-medium text-white/70 transition hover:text-white"
        >
          Download
        </a>
      </header>
      <iframe
        title={`${project.title} case study PDF`}
        src={`${pdfSrc}#view=FitH`}
        className="min-h-0 w-full flex-1 border-0 bg-[#0C1013]"
      />
    </main>
  );
}
