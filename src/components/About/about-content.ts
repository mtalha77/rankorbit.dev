/** Copy + data for the homepage About Us section (Figma Rank-Dev). */

export const ABOUT_HEADING = "About us";

export const ABOUT_DESCRIPTION =
  "At RankOrbit, we turn ambitious ideas into digital products that matter. Our team brings together creative thinking, strategic planning, and technical expertise to design and build scalable solutions that help businesses innovate, work smarter, and grow with confidence.";

export const ABOUT_PRODUCT_TAGS = [
  "Web Development",
  "UI/UX Design",
  "SaaS",
  "AI Solutions",
  "Mobile Apps",
] as const;

export type AboutCardVariant = "surface" | "accent";

export type AboutCard = {
  id: string;
  variant: AboutCardVariant;
  label?: string;
  tags?: readonly string[];
  value: string;
  description: string;
};

export const ABOUT_CARDS: readonly AboutCard[] = [
  {
    id: "products",
    variant: "surface",
    tags: ABOUT_PRODUCT_TAGS,
    label: "Flagship Platforms Delivered",
    value: "25+",
    description: "Products designed to keep up as your business scales.",
  },
  {
    id: "satisfaction",
    variant: "accent",
    label: "Star Rating on Clutch",
    value: "5.0",
    description:
      "Custom solutions that tackle real industry problems and support growth.",
  },
  {
    id: "expertise",
    variant: "surface",
    value: "15+",
    description:
      "Hands-on expertise behind every product, helping businesses grow and succeed.",
  },
  {
    id: "industries",
    variant: "accent",
    label: "Industries Served",
    value: "08+",
    description:
      "Solutions built around your industry, your needs, and your goals.",
  },
] as const;
