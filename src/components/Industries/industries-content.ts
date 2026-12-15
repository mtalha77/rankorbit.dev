/**
 * Copy + row data for homepage “Industries We Serve” (Figma Rank-Dev).
 * Images are served from Cloudinary.
 */

import { INDUSTRY_IMAGES, withCloudinaryTransforms } from "@/lib/media";

const landingIndustryImg = (url: string) =>
  withCloudinaryTransforms(url, "f_auto,q_auto,c_limit,w_1400");

export const INDUSTRIES_BADGE = "Industries We Serve";

export const INDUSTRIES_HEADING =
  "Turn Your Ideas Into Powerful Software Solutions";

export const INDUSTRIES_DESCRIPTION =
  "You shouldn’t have to spend weeks teaching developers how your business works. We bring proven industry experience and turn your ideas into private software you own.";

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
