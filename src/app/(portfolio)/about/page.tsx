import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, webPageSchema } from "@/lib/seo/schema";
import { AboutPage } from "@/components/AboutPage/AboutPage";
import { Footer } from "@/components/Footer/Footer";

export const metadata: Metadata = {
  alternates: canonical("/about"),
  title: "About Rank Orbit Dev | Product Engineering Studio",
  description:
    "Meet Rank Orbit Dev, a product engineering studio founded in 2023 with 80+ people. Senior-first teams build software you own for founders and operators.",
};

const schemas = [
  organizationSchema(),
  webPageSchema({
    type: "AboutPage",
    name: "About Rank Orbit Dev",
    description: String(metadata.description),
    path: "/about",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]),
];

export default function AboutRoutePage() {
  return (
    <>
      <JsonLd data={schemas} />
      <AboutPage />
      <Footer />
    </>
  );
}
