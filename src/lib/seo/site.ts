/**
 * Single source of truth for site-wide SEO facts.
 *
 * Everything Google, AI crawlers and schema markup say about the business
 * comes from here. Change a fact once, here, and every page follows.
 * Contact facts are read from `@/lib/organization` so the visible site and
 * the structured data can never disagree.
 */
import { ORGANIZATION } from "@/lib/organization";

/** Canonical origin. No trailing slash. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://rankorbit.dev"
).replace(/\/+$/, "");

export const BRAND = {
  /** Name used in titles, schema and AI-readable files. */
  name: "Rank Orbit Dev",
  alternateNames: ["RankOrbit Dev", "rankorbit.dev"],
  /** Short factual description. No superlatives, no unverifiable claims. */
  description:
    "Rank Orbit Dev is a product engineering studio that designs and builds custom software, SaaS platforms, MVPs, AI products and marketplaces for startups and growing companies, with a focus on healthcare SaaS.",
  /** Parent company. Rank Orbit (rankorbit.com) is the digital marketing agency. */
  parent: {
    name: "Rank Orbit",
    url: "https://rankorbit.com",
  },
  logo: ORGANIZATION.logo,
  email: ORGANIZATION.email,
  telephone: ORGANIZATION.telephone,
  sameAs: [...ORGANIZATION.sameAs],
  /** Topics the business is an authority on. Used by schema `knowsAbout`. */
  knowsAbout: [
    "Healthcare SaaS development",
    "Telehealth platform development",
    "Custom software development",
    "SaaS development",
    "MVP development",
    "AI product development",
    "AI agent development",
    "Marketplace development",
    "Dedicated development teams",
  ],
} as const;

/** Stable schema.org node ids, so every page references the same entities. */
export const SCHEMA_IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
} as const;

/** Build an absolute URL from a site path ("/about" -> "https://rankorbit.dev/about"). */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path === "/" ? "" : `/${path.replace(/^\/+/, "").replace(/\/+$/, "")}`;
  return `${SITE_URL}${clean}`;
}
