import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const content = getServiceSubPageContent("react-development");

export const metadata: Metadata = {
  alternates: canonical("/react-development"),
  title: content.meta.title,
  description: content.meta.description,
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "React development services",
    serviceType: "Web application development",
    description: content.meta.description,
    path: "/react-development",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "React development", path: "/react-development" },
  ]),
];

export default function ReactDevelopmentPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <ServiceSubPage content={content} workPath="/react-development" />
    </>
  );
}
