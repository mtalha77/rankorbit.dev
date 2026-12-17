import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { Footer } from "@/components/Footer/Footer";
import { FigmaPageContent } from "@/components/Figma/FigmaPageContent";

export const metadata: Metadata = {
  alternates: canonical("/figma"),
  title: "Figma Design Files & UI Showcase",
  description:
    "Browse live Figma files from Rank Orbit product, brand, and app design work. Open any file in a new tab. Contact Us Today",
};

export default function FigmaPage() {
  return (
    <>
      <FigmaPageContent />
      <Footer />
    </>
  );
}
