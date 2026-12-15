import type { Metadata } from "next";
import { MVP_PAGE } from "@/components/MvpDevelopment/content";
import { MvpPage } from "@/components/MvpDevelopment/MvpPage";

export const metadata: Metadata = {
  title: MVP_PAGE.meta.title,
  description: MVP_PAGE.meta.description,
};

export default function MvpDevelopmentPage() {
  return <MvpPage />;
}
