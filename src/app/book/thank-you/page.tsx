import type { Metadata } from "next";
import { BookThankYouClient } from "@/components/booking/book-thank-you-client";

export const metadata: Metadata = {
  title: "Booking confirmed | Rank Orbit Dev",
  description:
    "Your call with Rank Orbit Dev is confirmed. Check your email for the invite.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BookThankYouPage() {
  return <BookThankYouClient />;
}
