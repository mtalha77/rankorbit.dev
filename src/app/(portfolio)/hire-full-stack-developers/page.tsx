import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const content = getServiceSubPageContent("hire-full-stack-developers");

export const metadata: Metadata = {
  alternates: canonical("/hire-full-stack-developers"),
  title: content.meta.title,
  description: content.meta.description,
};

export default function HireFullStackDevelopersPage() {
  return <ServiceSubPage content={content} />;
}
