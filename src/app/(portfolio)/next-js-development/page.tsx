import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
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

export default function NextJsDevelopmentPage() {
  return <ServiceSubPage content={content} />;
}
