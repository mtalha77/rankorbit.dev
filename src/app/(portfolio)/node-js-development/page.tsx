import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const content = getServiceSubPageContent("node-js-development");

export const metadata: Metadata = {
  alternates: canonical("/node-js-development"),
  title: content.meta.title,
  description: content.meta.description,
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Node.js development services",
    serviceType: "Backend and API development",
    description: content.meta.description,
    path: "/node-js-development",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Node.js development", path: "/node-js-development" },
  ]),
];

export default function NodeJsDevelopmentPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <ServiceSubPage content={content} workPath="/node-js-development" />
    </>
  );
}
