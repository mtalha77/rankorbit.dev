import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { AboutPage } from "@/components/AboutPage/AboutPage";
import { Footer } from "@/components/Footer/Footer";

export const metadata: Metadata = {
  alternates: canonical("/about"),
  title: "About Us | Rank Orbit",
  description:
    "Meet Rank Orbit — a product engineering studio. Senior-first pods, software you own, and a team built for founders and operators who need to ship.",
};

export default function AboutRoutePage() {
  return (
    <>
      <AboutPage />
      <Footer />
    </>
  );
}
