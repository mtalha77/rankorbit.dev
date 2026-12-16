import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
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

export default function ReactNativeDevelopmentPage() {
  return <ServiceSubPage content={content} />;
}
