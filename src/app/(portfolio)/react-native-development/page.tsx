import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const content = getServiceSubPageContent("react-native-development");

export const metadata: Metadata = {
  alternates: canonical("/react-native-development"),
  title: content.meta.title,
  description: content.meta.description,
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "React Native app development services",
    serviceType: "Mobile app development",
    description: content.meta.description,
    path: "/react-native-development",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "React Native development", path: "/react-native-development" },
  ]),
];

export default function ReactNativeDevelopmentPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <ServiceSubPage content={content} />
    </>
  );
}
