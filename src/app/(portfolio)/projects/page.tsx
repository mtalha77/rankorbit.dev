import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { Footer } from "@/components/Footer/Footer";
import { Hero } from "@/components/Hero/Hero";
import { ProjectsSection } from "@/components/ProjectsSection/ProjectsSection";
export const metadata: Metadata = {
  alternates: canonical("/projects"),
  title: "Software Projects and Case Studies | Rank Orbit Dev",
  description:
    "Case studies of telehealth platforms, marketplaces, SaaS products and business software that Rank Orbit Dev designed, built and launched.",
};

export default function ProjectsPage() {
  return (
    <>
      <div className="min-h-[70vh]">
        <Hero />
      </div>
      <ProjectsSection />
      <Footer />
    </>
  );
}
