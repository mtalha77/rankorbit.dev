import type { Metadata } from "next";
import {
  getServiceSubPageContent,
  ServiceSubPage,
} from "@/components/DedicatedTeam/ServiceSubPage";

const content = getServiceSubPageContent("react-native-development");

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
};

export default function ReactNativeDevelopmentPage() {
  return <ServiceSubPage content={content} />;
}
