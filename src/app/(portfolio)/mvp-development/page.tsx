import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import { MVP_PAGE } from "@/components/MvpDevelopment/content";
import { MvpPage } from "@/components/MvpDevelopment/MvpPage";

export const metadata: Metadata = {
  alternates: canonical("/mvp-development"),
  title: MVP_PAGE.meta.title,
  description: MVP_PAGE.meta.description,
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "MVP development",
    serviceType: "MVP development",
    description: MVP_PAGE.meta.description,
    path: "/mvp-development",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "MVP development", path: "/mvp-development" },
  ]),
];

export default function MvpDevelopmentPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <MvpPage />
    </>
  );
}
