import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { MVP_PAGE } from "@/components/MvpDevelopment/content";
import { MvpPage } from "@/components/MvpDevelopment/MvpPage";

export const metadata: Metadata = {
  alternates: canonical("/mvp-development"),
  title: MVP_PAGE.meta.title,
  description: MVP_PAGE.meta.description,
};

export default function MvpDevelopmentPage() {
  return <MvpPage />;
}
