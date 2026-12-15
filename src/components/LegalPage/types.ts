export type LegalSection = {
  id: string;
  title: string;
  paragraphs: readonly string[];
};

export type LegalHighlight = {
  label: string;
};

export type LegalDocument = {
  title: string;
  subtitle: string;
  updated: string;
  eyebrow?: string;
  /** Plain-language summary chips under the hero. */
  highlights: readonly LegalHighlight[];
  sections: readonly LegalSection[];
};
