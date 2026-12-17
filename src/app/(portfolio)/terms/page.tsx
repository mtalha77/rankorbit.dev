import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { Footer } from "@/components/Footer/Footer";
import { LegalPage } from "@/components/LegalPage/LegalPage";
import { TERMS_AND_CONDITIONS } from "@/components/LegalPage/terms-content";

export const metadata: Metadata = {
  alternates: canonical("/terms"),
  title: "Terms & Conditions | Rank Orbit Dev",
  description:
    "Terms governing use of the Rank Orbit Dev website and how client software engagements are framed.",
};

export default function TermsRoutePage() {
  return (
    <>
      <LegalPage
        document={TERMS_AND_CONDITIONS}
        other={{ label: "Privacy Policy", href: "/privacy" }}
      />
      <Footer />
    </>
  );
}
