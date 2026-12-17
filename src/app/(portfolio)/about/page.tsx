import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { AboutPage } from "@/components/AboutPage/AboutPage";
import { Footer } from "@/components/Footer/Footer";

export const metadata: Metadata = {
  alternates: canonical("/about"),
  title: "About Rank Orbit Dev | Product Engineering Studio",
  description:
    "Meet Rank Orbit Dev, a product engineering studio founded in 2023 with 80+ people. Senior-first teams build software you own for founders and operators.",
};

export default function AboutRoutePage() {
  return (
    <>
      <AboutPage />
      <Footer />
    </>
  );
}
