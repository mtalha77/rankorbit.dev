import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, faqSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const PATH = "/industries/telehealth-app-development";
const content = getServiceSubPageContent("telehealth-app-development");

export const metadata: Metadata = {
  alternates: canonical(PATH),
  title: content.meta.title,
  description: content.meta.description,
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Telehealth app development",
    serviceType: "Telehealth app development",
    description: content.meta.description,
    path: PATH,
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
    { name: "Telehealth", path: PATH },
  ]),
  faqSchema(content.faqs.items.map((f) => ({ question: f.question, answer: f.answer }))),
];

export default function TelehealthAppDevelopmentPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <ServiceSubPage content={content} workPath={PATH} />
    </>
  );
}
