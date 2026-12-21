import { SCOPE_SERVICE_OPTIONS } from "@/lib/scope-form-options";

export const INDUSTRIES = [
  "Healthcare & Telehealth",
  "Hospitality & Real estate",
  "Coaching Web & Apps",
  "Custom Platforms & Marketplaces",
  "Something Else",
] as const;

export type Industry = (typeof INDUSTRIES)[number];

export const INDUSTRY_SERVICES: Record<Industry, readonly string[]> = {
  "Healthcare & Telehealth": [
    "Online clinic & subscription care",
    "Telehealth / video visits",
    "Patient portal & booking",
    "Clinic system (charts, billing, ops)",
    "Something else",
  ],
  "Hospitality & Real estate": [
    "Property site & booking",
    "Guest / owner portal",
    "Rebuild existing hospitality software",
    "Something else",
  ],
  "Coaching Web & Apps": [
    "Booking & client portal",
    "Program / course funnel",
    "Rebuild existing coaching software",
    "Something else",
  ],
  "Custom Platforms & Marketplaces": [
    "Multi-tenant SaaS platform",
    "Buyer & seller marketplace",
    "Internal ops platform",
    "Something else",
  ],
  "Something Else": SCOPE_SERVICE_OPTIONS,
};

const LEGACY_INDUSTRY_MAP: Record<string, Industry> = {
  Coaches: "Coaching Web & Apps",
  "Custom Platforms": "Custom Platforms & Marketplaces",
  Marketplaces: "Custom Platforms & Marketplaces",
};

export function normalizeIndustry(industry: string): string {
  const trimmed = industry.trim();
  if (!trimmed) return "";
  if ((INDUSTRIES as readonly string[]).includes(trimmed)) return trimmed;
  return LEGACY_INDUSTRY_MAP[trimmed] ?? trimmed;
}

export function servicesForIndustry(industry: string): readonly string[] {
  const normalized = normalizeIndustry(industry) as Industry;
  return INDUSTRY_SERVICES[normalized] ?? SCOPE_SERVICE_OPTIONS;
}
