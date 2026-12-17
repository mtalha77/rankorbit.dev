import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { Footer } from "@/components/Footer/Footer";
import { FigmaPageContent } from "@/components/Figma/FigmaPageContent";

export const metadata: Metadata = {
  alternates: canonical("/figma"),
  title: "Figma Design Work and UI Showcase | Rank Orbit Dev",
  description:
    "Browse live Figma files from Rank Orbit Dev product, app and interface design work. Open any file in a new tab to see the full design.",
};

export default function FigmaPage() {
  return (
    <>
      <FigmaPageContent />
      <Footer />
    </>
  );
}
