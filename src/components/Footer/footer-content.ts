import { BOOK_HREF } from "@/components/Header/nav-links";

/** Homepage footer copy — Figma Rank-Dev. */
export const FOOTER_HEADING_LINES = [
  "Let's Put a Team",
  "on Your Product",
] as const;

export const FOOTER_SUPPORT =
  "30 minutes. One call. A tailored team proposal in your inbox the same day." as const;

export const FOOTER_PRIMARY_CTA = {
  label: "Book a Call",
  href: BOOK_HREF,
} as const;

export const FOOTER_SECONDARY_CTA = {
  label: "Start Your Project",
  href: "/contact",
} as const;

export type FooterNavItem = {
  label: string;
  href: string;
  external?: boolean;
};

/** Bottom link row — only routes that exist in the current site nav. */
export const FOOTER_NAV_LINKS: FooterNavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/dedicated-development-team" },
  { label: "Custom software", href: "/custom-software-development" },
  { label: "Hire developers", href: "/hire-developers" },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About us", href: "/about" },
  { label: "Scope", href: "/scope" },
  { label: "Figma", href: "/figma" },
  { label: "FAQ", href: "/#faqs" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];
