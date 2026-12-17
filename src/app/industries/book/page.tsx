import type { Metadata } from "next";
import { NOINDEX, canonical } from "@/lib/seo/metadata";
import { BookPageFrame } from "@/components/custom-software/book-page-frame";
import { ScopeBookClient } from "@/components/custom-software/scope-book-client";
import { SCHEDULER_URL } from "@/lib/scheduler";

export const metadata: Metadata = {
  alternates: canonical("/industries/book"),
  robots: NOINDEX,
  title: "Book your call | Rank Orbit Dev",
  description:
    "Bring us the idea, business problem or process you want to improve.",
};

export default function IndustriesBookPage() {
  return (
    <BookPageFrame homeHref="/industries" homeLabel="Back to industries" useScopeSource>
      <ScopeBookClient schedulerUrl={SCHEDULER_URL} />
    </BookPageFrame>
  );
}
