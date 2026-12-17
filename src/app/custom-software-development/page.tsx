import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { LandingPage } from "@/components/custom-software/landing-page";

export const metadata: Metadata = {
  alternates: canonical("/custom-software-development"),
  title: "Custom Software Development Company | Rank Orbit Dev",
  description:
    "Custom software development company for US startups and growing teams. We plan, design and build web apps, SaaS and internal tools, then support them.",
};

export default function CustomSoftwarePage() {
  return <LandingPage />;
}
