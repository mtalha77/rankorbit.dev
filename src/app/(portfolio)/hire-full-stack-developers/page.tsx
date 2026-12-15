import type { Metadata } from "next";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const content = getServiceSubPageContent("hire-full-stack-developers");

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
};

export default function HireFullStackDevelopersPage() {
  return <ServiceSubPage content={content} />;
}
