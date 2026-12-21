import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const content = getServiceSubPageContent("hire-full-stack-developers");

export const metadata: Metadata = {
  alternates: canonical("/hire-full-stack-developers"),
  title: content.meta.title,
  description: content.meta.description,
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Hire full stack developers",
    serviceType: "Software developer staffing",
    description: content.meta.description,
    path: "/hire-full-stack-developers",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Hire full stack developers", path: "/hire-full-stack-developers" },
  ]),
];

export default function HireFullStackDevelopersPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <ServiceSubPage content={content} workPath="/hire-full-stack-developers" />
    </>
  );
}
