import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { ContactSection } from "@/components/ContactSection/ContactSection";
import { Footer } from "@/components/Footer/Footer";

export const metadata: Metadata = {
  alternates: canonical("/contact"),
  title: "Tell Us What You're Building | Contact Rank Orbit Dev",
  description:
    "A thirty minute call, no pitch deck. Share your project and leave with a rough scope and a realistic timeline. We reply within one working day.",
};

export default function ContactPage() {
  return (
    <>
      <ContactSection />
      <Footer />
    </>
  );
}