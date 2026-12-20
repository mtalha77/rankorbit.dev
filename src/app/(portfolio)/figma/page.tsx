import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";
import { Footer } from "@/components/Footer/Footer";
import { FigmaPageContent } from "@/components/Figma/FigmaPageContent";

export const metadata: Metadata = {
  alternates: canonical("/figma"),
  title: "Figma Design Work and UI Showcase | Rank Orbit Dev",
  description:
    "Browse live Figma files from Rank Orbit Dev product, app and interface design work. Open any file in a new tab to see the full design.",
};

const schemas = [
  webPageSchema({
    type: "CollectionPage",
    name: "Figma Design Work",
    description: String(metadata.description),
    path: "/figma",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Figma", path: "/figma" },
  ]),
];

export default function FigmaPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <FigmaPageContent />
      <Footer />
    </>
  );
}
