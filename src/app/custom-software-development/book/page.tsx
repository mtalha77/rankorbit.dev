import type { Metadata } from "next";
import { BookPageFrame } from "@/components/custom-software/book-page-frame";
import { ScopeBookClient } from "@/components/custom-software/scope-book-client";
import { SCHEDULER_URL } from "@/lib/scheduler";

export const metadata: Metadata = {
  title: "Book your call — RankOrbit",
  description:
    "Bring us the idea, business problem or process you want to improve.",
};

export default function BookPage() {
  return (
    <BookPageFrame
      homeHref="/custom-software-development"
      homeLabel="Back to custom software"
      useScopeSource
    >
      <ScopeBookClient schedulerUrl={SCHEDULER_URL} />
    </BookPageFrame>
  );
}
