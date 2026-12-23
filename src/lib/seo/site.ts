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
    /** The "Rank Orbit" LinkedIn page posts for the marketing agency, so it belongs to the parent. */
    sameAs: ["https://www.linkedin.com/company/rank-orbit/"],
    legalName: "Rank Orbit LLC",
    /**
     * Held by the parent entity, Rank Orbit LLC; scope covers digital marketing
     * and software development services. Verified on IAF CertSearch 17 Dec 2026.
     */
    credential: {
      name: "ISO/IEC 27001:2022 Information Security Management System",
      certificateNumber: "305026052098IS",
      certificationBody: "QRO Certification LLP",
      verifyUrl: "https://www.iafcertsearch.org/certification/2x5ig5dgCnEUYx7yY6KCHiRF",
    },
  },
  /** Founding year of Rank Orbit Dev, confirmed by Talha 17 Dec 2026. */
  foundingYear: "2023",
  /** Public team size, confirmed by Talha 17 Dec 2026. */
  minEmployees: 80,
  /**
   * The two co-founders, confirmed by Talha 23 Dec 2026. M Talha is also the blog author.
   * Shown on /about only (not the home page), and in the Organization schema.
   */
  founders: [
    {
      name: "Talha Arif",
      jobTitle: "Co-founder",
      /** Shown on /about. M Talha has no location line, by Talha's decision (23 Dec 2026). */
      location: "Based in the United States" as string | undefined,
      sameAs: ["https://www.linkedin.com/in/talha-arif-dev/"],
    },
    {
      name: "M Talha",
      jobTitle: "Co-founder",
      location: undefined as string | undefined,
      sameAs: ["https://www.linkedin.com/in/mtalha77/"],
    },
  ],
  logo: ORGANIZATION.logo,
  email: ORGANIZATION.email,
  telephone: ORGANIZATION.telephone,
  /**
   * Rank Orbit Dev's own profiles, checked 17 Dec 2026. Canonical profile URLs
   * (Facebook vanity URL, YouTube handle). The parent's LinkedIn page is not
   * listed here so search engines do not merge the two companies.
   */
  sameAs: [
    "https://www.linkedin.com/company/rankorbitdev/",
    "https://www.upwork.com/agencies/rankorbitdev/",
    "https://www.facebook.com/rankorbitdev/",
    "https://www.instagram.com/rankorbit.dev/",
    "https://x.com/rankorbitdev",
    "https://www.pinterest.com/rankorbitdev/",
    "https://www.youtube.com/@rankorbitdev",
  ],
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

/**
 * The only blog author (Talha, 17 Dec 2026). Shown as the visible byline and
 * used as the BlogPosting author so the markup matches the page.
 */
export const AUTHOR = {
  name: "M Talha",
  initials: "MT",
  url: "https://www.linkedin.com/in/mtalha77/",
  /** Optional headshot in /public; initials are shown until one is added. */
  image: undefined as string | undefined,
  bio: "M Talha oversees product delivery at Rank Orbit Dev, working with US founders on healthcare SaaS, AI products and marketplaces. Every post is checked by the engineer who built the project it describes.",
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

/**
 * Default link-preview image (1200x630) used when a page has no image of its
 * own: shown when rankorbit.dev links are shared on LinkedIn, X, Slack etc.
 */
export const SHARE_IMAGE = {
  url: "/rankorbit-dev-share.jpg",
  width: 1200,
  height: 630,
  alt: "Rank Orbit Dev: from product idea to MVP to scalable product",
} as const;
