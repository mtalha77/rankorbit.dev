import type { Metadata } from "next";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const content = getServiceSubPageContent("next-js-development");

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
};

export default function NextJsDevelopmentPage() {
  return <ServiceSubPage content={content} />;
}
