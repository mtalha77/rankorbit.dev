/**
 * Dedicated industry photography — distinct asset per industry family.
 * Used by Industries + Case Studies everywhere (no shared FIGMA / project thumbs).
 */

export const INDUSTRY_IMAGE = {
  healthcare: "/dedicated/industries/industry-healthcare.jpg",
  realEstate: "/dedicated/industries/industry-real-estate.jpg",
  ecommerce: "/dedicated/industries/industry-ecommerce.jpg",
  education: "/dedicated/industries/industry-education.jpg",
  saas: "/dedicated/industries/industry-saas.jpg",
  fintech: "/dedicated/industries/industry-fintech.jpg",
  ai: "/dedicated/industries/industry-ai.jpg",
  travel: "/dedicated/industries/industry-travel.jpg",
  manufacturing: "/dedicated/industries/industry-manufacturing.jpg",
  media: "/dedicated/industries/industry-media.jpg",
} as const;

export type IndustryImageSrc =
  (typeof INDUSTRY_IMAGE)[keyof typeof INDUSTRY_IMAGE];

const EXACT: Record<string, IndustryImageSrc> = {
  Healthcare: INDUSTRY_IMAGE.healthcare,
  "Healthcare platforms": INDUSTRY_IMAGE.healthcare,
  Healthtech: INDUSTRY_IMAGE.healthcare,
  "Health and wellness": INDUSTRY_IMAGE.healthcare,
  "Healthcare operations": INDUSTRY_IMAGE.healthcare,
  "Healthcare systems": INDUSTRY_IMAGE.healthcare,
  "Healthcare and life sciences": INDUSTRY_IMAGE.healthcare,
  "Fitness and sports": INDUSTRY_IMAGE.healthcare,

  "Real Estate": INDUSTRY_IMAGE.realEstate,
  "Real estate": INDUSTRY_IMAGE.realEstate,
  "Field services": INDUSTRY_IMAGE.realEstate,

  "E-commerce": INDUSTRY_IMAGE.ecommerce,
  "Marketplaces and e-commerce": INDUSTRY_IMAGE.ecommerce,
  Marketplaces: INDUSTRY_IMAGE.ecommerce,
  "Food delivery and retail": INDUSTRY_IMAGE.ecommerce,
  "Retail and D2C": INDUSTRY_IMAGE.ecommerce,
  "Retail and supply chain": INDUSTRY_IMAGE.ecommerce,
  "On-demand services": INDUSTRY_IMAGE.ecommerce,

  Education: INDUSTRY_IMAGE.education,
  "Education and edtech": INDUSTRY_IMAGE.education,
  "Education and research": INDUSTRY_IMAGE.education,

  "SaaS & B2B": INDUSTRY_IMAGE.saas,
  "SaaS & B2B products": INDUSTRY_IMAGE.saas,
  "SaaS and B2B software": INDUSTRY_IMAGE.saas,
  "SaaS platforms": INDUSTRY_IMAGE.saas,
  "B2B software": INDUSTRY_IMAGE.saas,
  "Early-stage startups": INDUSTRY_IMAGE.saas,
  "Internal tools": INDUSTRY_IMAGE.saas,
  "Professional services": INDUSTRY_IMAGE.saas,
  "Gaming and entertainment": INDUSTRY_IMAGE.saas,
  "IoT and telemetry": INDUSTRY_IMAGE.saas,

  Fintech: INDUSTRY_IMAGE.fintech,
  "Fintech systems": INDUSTRY_IMAGE.fintech,
  "Fintech and payments": INDUSTRY_IMAGE.fintech,
  "Banking and finance": INDUSTRY_IMAGE.fintech,
  "Financial services": INDUSTRY_IMAGE.fintech,

  "AI-powered products": INDUSTRY_IMAGE.ai,

  "Travel and hospitality": INDUSTRY_IMAGE.travel,
  "Travel and mobility": INDUSTRY_IMAGE.travel,

  Manufacturing: INDUSTRY_IMAGE.manufacturing,

  "Media and publishing": INDUSTRY_IMAGE.media,
  "Marketing and media": INDUSTRY_IMAGE.media,
};

const RULES: readonly { match: RegExp; src: IndustryImageSrc }[] = [
  { match: /health|wellness|clinical|patient|life science|fitness/i, src: INDUSTRY_IMAGE.healthcare },
  { match: /fintech|financ|bank|payment|loan|account experience/i, src: INDUSTRY_IMAGE.fintech },
  {
    match: /e-?commerce|marketplace|storefront|seller|retail|d2c|food delivery|loyalty|appointment|on-?demand/i,
    src: INDUSTRY_IMAGE.ecommerce,
  },
  { match: /education|edtech|learning|research|university/i, src: INDUSTRY_IMAGE.education },
  { match: /real estate|property|roof|field (service|inspection)/i, src: INDUSTRY_IMAGE.realEstate },
  { match: /travel|hospitality|mobility|hotel/i, src: INDUSTRY_IMAGE.travel },
  { match: /\bai\b|llm|machine learning|neural/i, src: INDUSTRY_IMAGE.ai },
  { match: /manufactur|factory|industrial|iot|telemetry/i, src: INDUSTRY_IMAGE.manufacturing },
  { match: /media|publishing|marketing|newsroom|content hub/i, src: INDUSTRY_IMAGE.media },
  {
    match: /saas|b2b|analytics|dashboard|startup|internal (tool|ops|operations)|software|gaming/i,
    src: INDUSTRY_IMAGE.saas,
  },
];

const ALL_INDUSTRY_IMAGES = Object.values(INDUSTRY_IMAGE);

/**
 * Resolve the industry photo for a card title.
 * Exact match → keyword rules → rotate industry assets by index (never FIGMA thumbs).
 */
export function resolveIndustryImage(
  title: string,
  index = 0,
): IndustryImageSrc {
  const exact = EXACT[title];
  if (exact) return exact;

  const byRule = RULES.find((rule) => rule.match.test(title));
  if (byRule) return byRule.src;

  return ALL_INDUSTRY_IMAGES[index % ALL_INDUSTRY_IMAGES.length]!;
}
