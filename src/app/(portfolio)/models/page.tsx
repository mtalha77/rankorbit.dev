import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";
import { Footer } from "@/components/Footer/Footer";
import { ModelsHero } from "@/components/ModelsHero/ModelsHero";
import { ModelsComparisonTable } from "@/components/ModelsComparisonTable/ModelsComparisonTable";
import { ModelsCards } from "@/components/ModelsCards/ModelsCards";
import { ModelsDetailsSection } from "@/components/ModelsDetailsSection/ModelsDetailsSection";
import { ModelsIncludedSection } from "@/components/ModelsIncludedSection/ModelsIncludedSection";
import { ModelsContactBanner } from "@/components/ModelsContactBanner/ModelsContactBanner";

export const metadata: Metadata = {
  alternates: canonical("/models"),
  title: "Software Development Pricing Models | Rank Orbit Dev",
  description:
    "Four ways to work with Rank Orbit Dev, from a fixed scope project to a dedicated product team. Compare commitment, billing and team structure.",
};

const schemas = [
  webPageSchema({
    type: "WebPage",
    name: "Software Development Pricing Models",
    description: String(metadata.description),
    path: "/models",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Pricing models", path: "/models" },
  ]),
];

export default function ModelsPage() {
  return (
    <>
      <JsonLd data={schemas} />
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
