import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const content = getServiceSubPageContent("hire-react-developers");

export const metadata: Metadata = {
  alternates: canonical("/hire-react-developers"),
  title: content.meta.title,
  description: content.meta.description,
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Hire React developers",
    serviceType: "Software developer staffing",
    description: content.meta.description,
    path: "/hire-react-developers",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Hire React developers", path: "/hire-react-developers" },
  ]),
];

export default function HireReactDevelopersPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <ServiceSubPage content={content} workPath="/hire-react-developers" />
    </>
  );
}
