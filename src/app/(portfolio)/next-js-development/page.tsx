import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const content = getServiceSubPageContent("next-js-development");

export const metadata: Metadata = {
  alternates: canonical("/next-js-development"),
  title: content.meta.title,
  description: content.meta.description,
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Next.js development services",
    serviceType: "Web application development",
    description: content.meta.description,
    path: "/next-js-development",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Next.js development", path: "/next-js-development" },
  ]),
];

export default function NextJsDevelopmentPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <ServiceSubPage content={content} workPath="/next-js-development" />
    </>
  );
}
