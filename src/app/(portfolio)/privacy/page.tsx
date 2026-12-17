import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { Footer } from "@/components/Footer/Footer";
import { LegalPage } from "@/components/LegalPage/LegalPage";
import { PRIVACY_POLICY } from "@/components/LegalPage/privacy-content";

export const metadata: Metadata = {
  alternates: canonical("/privacy"),
  title: "Privacy Policy | Rank Orbit Dev",
  description:
    "How Rank Orbit Dev collects, uses and protects personal information when you visit our site or contact us.",
};

export default function PrivacyRoutePage() {
  return (
    <>
      <LegalPage
        document={PRIVACY_POLICY}
        other={{ label: "Terms & Conditions", href: "/terms" }}
      />
      <Footer />
    </>
  );
}
