import type { Metadata } from "next";
import { StandaloneBookClient } from "@/components/booking/standalone-book-client";
import { HUBSPOT_BOOKING_FORM_URL } from "@/lib/scheduler";

export const metadata: Metadata = {
  title: "Book a call — RankOrbit",
  description:
    "Share a few details and pick a time to talk about your project with RankOrbit.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function BookPage() {
  return <StandaloneBookClient schedulerUrl={HUBSPOT_BOOKING_FORM_URL} />;
}
