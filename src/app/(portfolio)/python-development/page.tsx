import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const content = getServiceSubPageContent("python-development");

export const metadata: Metadata = {
  alternates: canonical("/python-development"),
  title: content.meta.title,
  description: content.meta.description,
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Python development services",
    serviceType: "Backend, data and machine learning development",
    description: content.meta.description,
    path: "/python-development",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Python development", path: "/python-development" },
  ]),
];

export default function PythonDevelopmentPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <ServiceSubPage content={content} />
    </>
  );
}
