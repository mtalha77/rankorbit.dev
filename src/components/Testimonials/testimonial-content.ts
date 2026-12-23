/**
 * Copy + deck data for homepage Testimonials (Figma Rank-Dev).
 * Scroll flips through the full deck until the last card.
 */

export const TESTIMONIALS_BADGE = "Testimonial";

export const TESTIMONIALS_HEADING =
  "From Vision to Reality, Told by Our Clients";

export const TESTIMONIALS_DESCRIPTION =
  "Real stories from the people behind the projects. See how our partnership, expertise, and dedication help businesses turn their vision into reality.";

export type StackTestimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  initials: string;
  /** Avatar fill (Figma). */
  avatarColor: string;
  /** Where the review is published, when it is a verified third-party review. */
  source?: { label: string; href: string };
};

const AVATAR_COLORS = [
  "#4A90E2",
  "#6B7280",
  "#0C1013",
  "#5ECC7C",
  "#8B5CF6",
  "#E07A3D",
] as const;

/** Full deck — scroll flips front card through each entry. */
export const TESTIMONIAL_STACK: readonly StackTestimonial[] = [
  {
    id: "rickey",
    name: "Rickey Jasper II",
    role: "Co-Founder, ALTR HOUSE",
    quote: "Rank Orbit Dev's project management is amazing.",
    initials: "RJ",
    avatarColor: AVATAR_COLORS[5],
    source: {
      label: "Verified Clutch review, 5.0 overall",
      href: "https://clutch.co/profile/rank-orbit-dev",
    },
  },
  {
    id: "ed",
    name: "Dr. Ed",
    role: "Teledental",
    quote:
      "We needed booking, payments, dashboards, and video in one product. Rank Orbit Dev delivered the full telehealth system we run on.",
    initials: "DE",
    avatarColor: AVATAR_COLORS[0],
  },
  {
    id: "kevin",
    name: "Kevin",
    role: "Caro Health",
    quote:
      "It went beyond basic telehealth. Referrals, analytics, and payments all sit in one product our team can actually use.",
    initials: "K",
    avatarColor: AVATAR_COLORS[1],
  },
  {
    id: "femi",
    name: "Femi Adeyemo",
    role: "Araya",
    quote:
      "Multi-tenant complexity and insurance verification are hard. Rank Orbit Dev built a system that scales with us.",
    initials: "FA",
    avatarColor: AVATAR_COLORS[2],
  },
  {
    id: "hussein",
    name: "Hussein",
    role: "MedDox AI",
    quote:
      "Healthcare, AI, and compliance in one platform. That combination is exactly what we needed shipped.",
    initials: "H",
    avatarColor: AVATAR_COLORS[3],
  },
] as const;

/** Scroll distance per card in the pin track (vh). */
export const TESTIMONIAL_TRACK_VH = 85;
