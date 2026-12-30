/**
 * Route registry: every public URL the site serves, and how search engines
 * should treat it. The sitemap, robots rules, llms.txt and the automated SEO
 * checks all read from this list.
 *
 * Rules
 * - One primary keyword per indexable page. Never reuse a primary keyword.
 * - A new public page must be added here in the same change that creates it.
 * - `inSitemap: false` keeps a page out of the sitemap without de-indexing it.
 * - `index: false` pages must also set `robots: NOINDEX` in their metadata.
 */

export type RouteSegment =
  | "core"
  | "service"
  | "stack"
  | "company"
  | "landing"
  | "legal"
  | "utility";

export type SeoRoute = {
  path: string;
  segment: RouteSegment;
  index: boolean;
  inSitemap: boolean;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  /** The one search query this page is built to answer (US). */
  primaryKeyword?: string;
  /** One factual line for llms.txt and internal docs. */
  summary?: string;
};

export const SEO_ROUTES: readonly SeoRoute[] = [
  {
    path: "/",
    segment: "core",
    index: true,
    inSitemap: true,
    priority: 1,
    changeFrequency: "weekly",
    primaryKeyword: "custom software development company for startups",
    summary: "Home: what Rank Orbit Dev builds, how it works, team and client stories.",
  },
  {
    path: "/custom-software-development",
    segment: "service",
    index: true,
    inSitemap: true,
    priority: 0.9,
    changeFrequency: "monthly",
    primaryKeyword: "custom software development company",
    summary: "Custom software development: web apps, SaaS platforms and business software, from idea to launch.",
  },
  {
    path: "/mvp-development",
    segment: "service",
    index: true,
    inSitemap: true,
    priority: 0.9,
    changeFrequency: "monthly",
    primaryKeyword: "mvp development company",
    summary: "MVP development for startups: scoping, design, build and launch, with timelines and engagement options.",
  },
  {
    path: "/dedicated-development-team",
    segment: "service",
    index: true,
    inSitemap: true,
    priority: 0.9,
    changeFrequency: "monthly",
    primaryKeyword: "dedicated development team",
    summary: "Dedicated product teams that work only on one client's product, with engagement models and hiring process.",
  },
  {
    path: "/models",
    segment: "company",
    index: true,
    inSitemap: true,
    priority: 0.7,
    changeFrequency: "monthly",
    primaryKeyword: "software development pricing models",
    summary: "Engagement models and typical price ranges for MVPs, full products, custom software and ongoing support.",
  },
  {
    path: "/hire-full-stack-developers",
    segment: "stack",
    index: true,
    inSitemap: true,
    priority: 0.6,
    changeFrequency: "monthly",
    primaryKeyword: "hire full stack developers",
  },
  {
    path: "/hire-react-developers",
    segment: "stack",
    index: true,
    inSitemap: true,
    priority: 0.6,
    changeFrequency: "monthly",
    primaryKeyword: "hire react developers",
  },
  {
    path: "/react-development",
    segment: "stack",
    index: true,
    inSitemap: true,
    priority: 0.6,
    changeFrequency: "monthly",
    primaryKeyword: "react development services",
  },
  {
    path: "/next-js-development",
    segment: "stack",
    index: true,
    inSitemap: true,
    priority: 0.6,
    changeFrequency: "monthly",
    primaryKeyword: "next js development services",
  },
  {
    path: "/node-js-development",
    segment: "stack",
    index: true,
    inSitemap: true,
    priority: 0.6,
    changeFrequency: "monthly",
    primaryKeyword: "node js development services",
  },
  {
    path: "/react-native-development",
    segment: "stack",
    index: true,
    inSitemap: true,
    priority: 0.6,
    changeFrequency: "monthly",
    primaryKeyword: "react native app development services",
  },
  {
    path: "/ai-mvp-development",
    segment: "service",
    index: true,
    inSitemap: true,
    priority: 0.8,
    changeFrequency: "monthly",
    primaryKeyword: "ai mvp development",
    summary: "AI MVP development: a first version of an AI product, tested on real cases, with answer logs, a human review step and a spending cap per user.",
  },
  {
    path: "/industries/healthcare-software-development",
    segment: "service",
    index: true,
    inSitemap: true,
    priority: 0.8,
    changeFrequency: "monthly",
    primaryKeyword: "healthcare software development company",
    summary: "Healthcare software development: telehealth platforms, patient portals and clinic software built for HIPAA requirements.",
  },
  {
    path: "/industries/telehealth-app-development",
    segment: "service",
    index: true,
    inSitemap: true,
    priority: 0.8,
    changeFrequency: "monthly",
    primaryKeyword: "telehealth app development company",
    summary: "Telehealth app development: video visits, online clinics with provider review, and subscription care, built for HIPAA requirements.",
  },
  {
    path: "/python-development",
    segment: "stack",
    index: true,
    inSitemap: true,
    priority: 0.6,
    changeFrequency: "monthly",
    primaryKeyword: "python development services",
  },
  {
    path: "/projects",
    segment: "company",
    index: true,
    inSitemap: true,
    priority: 0.7,
    changeFrequency: "monthly",
    summary: "Portfolio of shipped products and case studies.",
  },
  {
    path: "/about",
    segment: "company",
    index: true,
    inSitemap: true,
    priority: 0.6,
    changeFrequency: "monthly",
    summary: "About Rank Orbit Dev: who we are, the team and what we believe.",
  },
  {
    path: "/scope",
    segment: "company",
    index: true,
    inSitemap: true,
    priority: 0.5,
    changeFrequency: "monthly",
    summary: "Scope a product: a guided configurator for an initial estimate.",
  },
  {
    path: "/contact",
    segment: "company",
    index: true,
    inSitemap: true,
    priority: 0.5,
    changeFrequency: "yearly",
  },
  {
    path: "/figma",
    segment: "company",
    index: true,
    inSitemap: true,
    priority: 0.3,
    changeFrequency: "monthly",
  },
  // The blog index is added to the sitemap automatically once posts exist.
  {
    path: "/blog",
    segment: "company",
    index: true,
    inSitemap: false,
    priority: 0.6,
    changeFrequency: "weekly",
  },
  { path: "/privacy", segment: "legal", index: true, inSitemap: true, priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", segment: "legal", index: true, inSitemap: true, priority: 0.2, changeFrequency: "yearly" },

  // Landing pages built for paid ads. /industries and /hire-developers also rank organically (17 Dec 2026); /vibe-code-rescue joined the sitemap 19 Dec 2026, ahead of its supporting blog post.
  // until each one is reviewed for overlap with the service pages above.
  {
    path: "/industries",
    segment: "landing",
    index: true,
    inSitemap: true,
    priority: 0.8,
    changeFrequency: "monthly",
    primaryKeyword: "industry software development",
    summary: "Industry hub: custom software for healthcare and telehealth, marketplaces, hospitality, real estate and coaching.",
  },
  {
    path: "/hire-developers",
    segment: "landing",
    index: true,
    inSitemap: true,
    priority: 0.8,
    changeFrequency: "monthly",
    primaryKeyword: "hire software developers",
    summary: "Hire senior software developers who join your team and overlap with your working hours.",
  },
  { path: "/vibe-code-rescue", segment: "landing", index: true, inSitemap: true, priority: 0.7, changeFrequency: "monthly" },

  // Booking and thank-you steps: never indexed.
  { path: "/book", segment: "utility", index: false, inSitemap: false, priority: 0, changeFrequency: "yearly" },
  { path: "/book/thank-you", segment: "utility", index: false, inSitemap: false, priority: 0, changeFrequency: "yearly" },
  { path: "/custom-software-development/book", segment: "utility", index: false, inSitemap: false, priority: 0, changeFrequency: "yearly" },
  { path: "/hire-developers/book", segment: "utility", index: false, inSitemap: false, priority: 0, changeFrequency: "yearly" },
  { path: "/industries/book", segment: "utility", index: false, inSitemap: false, priority: 0, changeFrequency: "yearly" },
  { path: "/vibe-code-rescue/book", segment: "utility", index: false, inSitemap: false, priority: 0, changeFrequency: "yearly" },

  // Hire-developers request form steps and case-study PDF viewers: never indexed.
  { path: "/hire-developers/stack", segment: "utility", index: false, inSitemap: false, priority: 0, changeFrequency: "yearly" },
  { path: "/hire-developers/team", segment: "utility", index: false, inSitemap: false, priority: 0, changeFrequency: "yearly" },
  { path: "/hire-developers/contact", segment: "utility", index: false, inSitemap: false, priority: 0, changeFrequency: "yearly" },
];

/** Paths that must never be crawled. */
export const DISALLOWED_PATHS = ["/admin", "/api/"] as const;

export function getRoute(path: string): SeoRoute | undefined {
  return SEO_ROUTES.find((r) => r.path === path);
}
