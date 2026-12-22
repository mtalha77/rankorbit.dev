/**
 * Copy + row data for homepage “Industries We Serve” (Figma Rank-Dev).
 * Images are served from Cloudinary.
 */

import { INDUSTRY_IMAGES, withCloudinaryTransforms } from "@/lib/media";

const landingIndustryImg = (url: string) =>
  withCloudinaryTransforms(url, "f_auto,q_auto,c_limit,w_1400");

export const INDUSTRIES_BADGE = "Industries We Serve";

export const INDUSTRIES_HEADING =
  "Software for the industries we know best";

export const INDUSTRIES_DESCRIPTION =
  "You should not have to spend weeks teaching developers how your business works. These are the four areas where we have shipped the most products.";

export type IndustryRow = {
  id: string;
  /** Industry name — shown on the left. */
  leftLabel: string;
  /** Supporting description — shown on the right / under the name. */
  description: string;
  imageSrc: string;
  imageAlt: string;
  /** CSS object-position for cover crop (default center). */
  imagePosition?: string;
};

export const INDUSTRY_ROWS: readonly IndustryRow[] = [
  {
    id: "healthcare",
    leftLabel: "Healthcare",
    description:
      "Telehealth platforms, patient portals, and compliance-ready products.",
    imageSrc: INDUSTRY_IMAGES.healthcare,
    imageAlt:
      "Healthcare: Telehealth platforms, patient portals, and compliance-ready products",
    imagePosition: "center center",
  },
  {
    id: "real-estate",
    leftLabel: "Real Estate",
    description:
      "Property management, listings, and client-facing tools.",
    imageSrc: landingIndustryImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795534797/real_estate_ps5fcf.jpg",
    ),
    imageAlt:
      "Real Estate: Property management, listings, and client-facing tools",
  },
  {
    id: "ecommerce",
    leftLabel: "E-commerce",
    description:
      "Storefronts, retail systems, and custom integrations.",
    imageSrc: INDUSTRY_IMAGES.ecommerce,
    imageAlt:
      "E-commerce: Storefronts, retail systems, and custom integrations",
  },
  {
    id: "education",
    leftLabel: "Education",
    description:
      "E-learning platforms, course management, and student dashboards.",
    imageSrc: landingIndustryImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795534827/education_b5m4i9.png",
    ),
    imageAlt:
      "Education: E-learning platforms, course management, and student dashboards",
  },
] as const;


/** Homepage grid: the four industries we ship most in, each shown with a real project. */
export type HomeIndustry = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  builds: readonly string[];
  /** Case study whose device mockup is shown on the card. */
  projectSlug: string;
  projectName: string;
  href: string;
  cta: string;
};

export const HOME_INDUSTRIES: readonly HomeIndustry[] = [
  {
    id: "healthcare",
    eyebrow: "Healthcare & telehealth",
    title: "Telehealth and clinic software",
    description:
      "Online clinics, patient portals and practice systems, built for HIPAA requirements from the first sprint.",
    builds: ["Online clinics", "Video visits", "Patient portals", "Clinic operations"],
    projectSlug: "brello-health",
    projectName: "Brello Health",
    href: "/industries/healthcare-software-development",
    cta: "Healthcare software",
  },
  {
    id: "marketplaces",
    eyebrow: "Marketplaces",
    title: "Two-sided marketplaces",
    description:
      "Listings, onboarding, checkout, payouts and reviews for platforms that connect buyers with sellers or providers.",
    builds: ["Listings & search", "Payments & payouts", "Messaging", "Admin tools"],
    projectSlug: "task",
    projectName: "TASK",
    href: "/projects",
    cta: "Marketplace projects",
  },
  {
    id: "fintech",
    eyebrow: "Fintech",
    title: "Finance apps and trading platforms",
    description:
      "Mobile finance apps, trading platforms and dashboards where accuracy, security and speed matter.",
    builds: ["Mobile apps", "Subscriptions", "Dashboards", "AI assistants"],
    projectSlug: "quatta",
    projectName: "Quatta",
    href: "/projects/quatta",
    cta: "Quatta case study",
  },
  {
    id: "saas-ai",
    eyebrow: "SaaS & AI products",
    title: "SaaS platforms and AI products",
    description:
      "Subscription products and AI features with accounts, billing and admin tools, ready for paying users.",
    builds: ["Multi-tenant SaaS", "AI features", "Billing", "Analytics"],
    projectSlug: "alter-house",
    projectName: "ALTR HOUSE",
    href: "/mvp-development",
    cta: "MVP development",
  },
] as const;
