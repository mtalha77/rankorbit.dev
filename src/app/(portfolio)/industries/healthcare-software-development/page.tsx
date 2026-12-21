import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, faqSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const PATH = "/industries/healthcare-software-development";
const content = getServiceSubPageContent("healthcare-software-development");

export const metadata: Metadata = {
  alternates: canonical(PATH),
  title: content.meta.title,
  description: content.meta.description,
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Healthcare software development",
    serviceType: "Healthcare software development",
    description: content.meta.description,
    path: PATH,
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
    { name: "Healthcare", path: PATH },
  ]),
  faqSchema(content.faqs.items.map((f) => ({ question: f.question, answer: f.answer }))),
];

export default function HealthcareSoftwareDevelopmentPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <ServiceSubPage content={content} workPath={PATH} />
    </>
  );
}
