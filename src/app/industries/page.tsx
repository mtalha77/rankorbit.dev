import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, faqSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import { landingFaqItems } from "@/lib/landing-faqs";
import { LandingPage } from "@/components/custom-software/landing-page";

export const metadata: Metadata = {
  alternates: canonical("/industries"),
  title: "Healthcare & Industry Software Development | Rank Orbit Dev",
  description:
    "Custom software for healthcare and telehealth, marketplaces, hospitality, real estate and coaching, planned, designed and built by one senior team.",
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Healthcare and industry software development",
    serviceType: "Custom software development",
    description: "Custom software for healthcare and telehealth, marketplaces, hospitality, real estate and coaching, planned, designed and built by one senior team.",
    path: "/industries",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ]),
  faqSchema(landingFaqItems({ startingPrice: true })),
];

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <LandingPage variant="industries" />
    </>
  );
}
