import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { Footer } from "@/components/Footer/Footer";
import { ScopePage } from "@/components/ScopePage/ScopePage";

export const metadata: Metadata = {
  alternates: canonical("/scope"),
  title: "Scope Your Software Product | Rank Orbit Dev",
  description:
    "Configure product type, features, scale, and timeline. Get a recommended stack and book a call for a tailored proposal.",
};

export default function ScopeRoutePage() {
  return (
    <>
      <ScopePage />
      <Footer />
    </>
  );
}
