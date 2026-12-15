import { StudioPageHero } from "@/components/StudioPageHero/StudioPageHero";
import type { LegalDocument } from "@/components/LegalPage/types";

type LegalHeroProps = {
  document: LegalDocument;
  other?: { label: string; href: string };
};

/** Compact editorial legal hero — studio pattern, document-first. */
export function LegalHero({ document, other }: LegalHeroProps) {
  return (
    <StudioPageHero
      accent="legal"
      titleId="legal-page-heading"
      eyebrow={document.eyebrow}
      title={document.title}
      subtitle={document.subtitle}
      meta={`Last updated · ${document.updated}`}
      primaryCta={{ label: "Contact Us", href: "/contact" }}
      secondaryCta={
        other
          ? { label: other.label, href: other.href }
          : { label: "Book a Call", href: "/book" }
      }
    />
  );
}
