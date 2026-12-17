import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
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

export default function PythonDevelopmentPage() {
  return <ServiceSubPage content={content} />;
}
