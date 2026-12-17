import type { Metadata } from "next";
import { NOINDEX, canonical } from "@/lib/seo/metadata";
import { BookPageFrame } from "@/components/custom-software/book-page-frame";
import { HireBookClient } from "@/components/custom-software/hire-book-client";
import { SCHEDULER_URL } from "@/lib/scheduler";

export const metadata: Metadata = {
  alternates: canonical("/hire-developers/book"),
  robots: NOINDEX,
  title: "Book your call | Rank Orbit Dev",
  description:
    "Bring us the idea, business problem or process you want to improve.",
};

export default function HireDevelopersBookPage() {
  return (
    <BookPageFrame homeHref="/hire-developers" homeLabel="Back to hire developers">
      <HireBookClient schedulerUrl={SCHEDULER_URL} />
    </BookPageFrame>
  );
}
