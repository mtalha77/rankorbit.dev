import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { Footer } from "@/components/Footer/Footer";
import { ModelsHero } from "@/components/ModelsHero/ModelsHero";
import { ModelsComparisonTable } from "@/components/ModelsComparisonTable/ModelsComparisonTable";
import { ModelsCards } from "@/components/ModelsCards/ModelsCards";
import { ModelsDetailsSection } from "@/components/ModelsDetailsSection/ModelsDetailsSection";
import { ModelsIncludedSection } from "@/components/ModelsIncludedSection/ModelsIncludedSection";
import { ModelsContactBanner } from "@/components/ModelsContactBanner/ModelsContactBanner";

export const metadata: Metadata = {
  alternates: canonical("/models"),
  title: "Engagement Models | How to Work With Rank Orbit Dev",
  description:
    "Four ways to work with Rank Orbit Dev, from a fixed scope project to a dedicated product team. Compare commitment, billing and team structure, then pick the one that fits.",
};

export default function ModelsPage() {
  return (
    <>
      <ModelsHero />
      <ModelsComparisonTable />
      <ModelsCards />
      <ModelsDetailsSection />
      <ModelsIncludedSection />
      <ModelsContactBanner />
      <Footer />
    </>
  );
}
