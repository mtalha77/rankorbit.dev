import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { LandingPage } from "@/components/custom-software/landing-page";

export const metadata: Metadata = {
  alternates: canonical("/industries"),
};

export default function IndustriesPage() {
  return <LandingPage variant="industries" />;
}
