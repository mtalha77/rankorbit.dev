import type { Metadata } from "next";
import { BookPageFrame } from "@/components/custom-software/book-page-frame";
import { ScopeBookClient } from "@/components/custom-software/scope-book-client";
import { SCHEDULER_URL } from "@/lib/scheduler";

export const metadata: Metadata = {
  title: "Book your rescue call — RankOrbit",
  description:
    "Show us the repo, demo, or failure mode. We’ll map a rescue plan with our Tech Lead.",
};

export default function VibeCodeRescueBookPage() {
  return (
    <BookPageFrame
      homeHref="/vibe-code-rescue"
      homeLabel="Back to vibe code rescue"
      useScopeSource
    >
      <ScopeBookClient schedulerUrl={SCHEDULER_URL} />
    </BookPageFrame>
  );
}
