import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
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

export default function NodeJsDevelopmentPage() {
  return <ServiceSubPage content={content} />;
}
