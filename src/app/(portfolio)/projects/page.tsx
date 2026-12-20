import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";
import { Footer } from "@/components/Footer/Footer";
import { Hero } from "@/components/Hero/Hero";
import { ProjectsSection } from "@/components/ProjectsSection/ProjectsSection";
export const metadata: Metadata = {
  alternates: canonical("/projects"),
  title: "Software Projects and Case Studies | Rank Orbit Dev",
  description:
    "Case studies of telehealth platforms, marketplaces, SaaS products and business software that Rank Orbit Dev designed, built and launched.",
};

const schemas = [
  webPageSchema({
    type: "CollectionPage",
    name: "Software Projects and Case Studies",
    description: String(metadata.description),
    path: "/projects",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ]),
];

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <div className="min-h-[70vh]">
        <Hero />
      </div>
      <ProjectsSection />
      <Footer />
    </>
  );
}
