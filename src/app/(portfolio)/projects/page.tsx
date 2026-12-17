import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { Footer } from "@/components/Footer/Footer";
import { Hero } from "@/components/Hero/Hero";
import { ProjectsSection } from "@/components/ProjectsSection/ProjectsSection";
export const metadata: Metadata = {
  alternates: canonical("/projects"),
  title: "Professional Digital Projects Portfolio & Case Studies",
  description:
    "Explore successful digital projects, innovative solutions, and proven results across multiple industries delivered with quality and expertise. Contact Us Today",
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
