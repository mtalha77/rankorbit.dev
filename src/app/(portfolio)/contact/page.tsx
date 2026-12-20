import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";
import { ContactSection } from "@/components/ContactSection/ContactSection";
import { Footer } from "@/components/Footer/Footer";

export const metadata: Metadata = {
  alternates: canonical("/contact"),
  title: "Tell Us What You're Building | Contact Rank Orbit Dev",
  description:
    "A thirty minute call, no pitch deck. Share your project and leave with a rough scope and a realistic timeline. We reply within one working day.",
};

const schemas = [
  webPageSchema({
    type: "ContactPage",
    name: "Contact Rank Orbit Dev",
    description: String(metadata.description),
    path: "/contact",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]),
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <ContactSection />
      <Footer />
    </>
  );
}