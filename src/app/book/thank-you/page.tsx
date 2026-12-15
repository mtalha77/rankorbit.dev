import type { Metadata } from "next";
import { BookThankYouClient } from "@/components/booking/book-thank-you-client";

export const metadata: Metadata = {
  title: "Booking confirmed — RankOrbit",
  description:
    "Your call with RankOrbit is confirmed. Check your email for the invite.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function BookThankYouPage() {
  return <BookThankYouClient />;
}
