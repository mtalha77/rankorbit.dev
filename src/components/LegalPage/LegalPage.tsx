import { LegalDocumentSection } from "@/components/LegalPage/LegalDocumentSection";
import { LegalHero } from "@/components/LegalPage/LegalHero";
import type { LegalDocument } from "@/components/LegalPage/types";

type LegalPageProps = {
  document: LegalDocument;
  /** Other legal page link for cross-nav. */
  other?: { label: string; href: string };
};

/**
 * Privacy / Terms — editorial document layout:
 * studio hero, summary strip, sticky TOC, precise reading column.
 * Desktop pins the reader until all sections are scrolled; then footer follows.
 */
export function LegalPage({ document, other }: LegalPageProps) {
  return (
    <>
      <LegalHero document={document} other={other} />
      <LegalDocumentSection document={document} />
    </>
  );
}
