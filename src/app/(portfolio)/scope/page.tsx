import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";
import { Footer } from "@/components/Footer/Footer";
import { ScopePage } from "@/components/ScopePage/ScopePage";

export const metadata: Metadata = {
  alternates: canonical("/scope"),
  title: "Scope Your Software Product | Rank Orbit Dev",
  description:
    "Configure product type, features, scale, and timeline. Get a recommended stack and book a call for a tailored proposal.",
};

const schemas = [
  webPageSchema({
    type: "WebPage",
    name: "Scope Your Software Product",
    description: String(metadata.description),
    path: "/scope",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Scope", path: "/scope" },
  ]),
];

export default function ScopeRoutePage() {
  return (
    <>
      <JsonLd data={schemas} />
      <ScopePage />
      <Footer />
    </>
  );
}
