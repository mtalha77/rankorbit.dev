import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import { LandingPage } from "@/components/custom-software/landing-page";

export const metadata: Metadata = {
  alternates: canonical("/custom-software-development"),
  title: "Custom Software Development Company | Rank Orbit Dev",
  description:
    "Custom software development company for US startups and growing teams. We plan, design and build web apps, SaaS and internal tools, then support them.",
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Custom software development",
    serviceType: "Custom software development",
    description: "Custom software development company for US startups and growing teams. We plan, design and build web apps, SaaS and internal tools, then support them.",
    path: "/custom-software-development",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Custom software", path: "/custom-software-development" },
  ]),
];

export default function CustomSoftwarePage() {
  return (
    <>
      <JsonLd data={schemas} />
      <LandingPage />
    </>
  );
}
