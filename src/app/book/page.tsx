import type { Metadata } from "next";
import { NOINDEX, canonical } from "@/lib/seo/metadata";
import { StandaloneBookClient } from "@/components/booking/standalone-book-client";
import { HUBSPOT_BOOKING_FORM_URL } from "@/lib/scheduler";

export const metadata: Metadata = {
  title: "Book a call | Rank Orbit Dev",
  description:
    "Share a few details and pick a time to talk about your project with Rank Orbit Dev.",
  alternates: canonical("/book"),
  robots: NOINDEX,
};

export default function BookPage() {
  return <StandaloneBookClient schedulerUrl={HUBSPOT_BOOKING_FORM_URL} />;
}
