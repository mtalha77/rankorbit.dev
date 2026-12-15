import { withCloudinaryTransforms } from "@/lib/media";

/**
 * Project heroes are served from Cloudinary.
 * PDFs remain under `public/projects/{mediaFolder}/{mediaFolder}.pdf`.
 */

function heroImg(url: string, width = 1600): string {
  return withCloudinaryTransforms(url, `f_auto,q_auto,c_limit,w_${width}`);
}

export function projectPdfPath(mediaFolder: string): string {
  return `/projects/${mediaFolder}/${mediaFolder}.pdf`;
}

export const PROJECTS = [
  {
    mediaFolder: "1",
    slug: "boxypack",
    title: "BoxyPack",
    metaTitle: "Premium Custom Packaging Solutions Project Showcase",
    metaDescription:
      "View our custom packaging project featuring innovative designs, premium quality solutions, and proven branding results by Boxy Pack. Contact Us Today",
    subtitle: "Brand & product experience",
    description:
      "Brand, interface, and visual design for BoxyPack—focused on clarity, packaging presence, and a cohesive digital experience.",
    year: "2024",
    role: "Design + Development",
    client: "BoxyPack",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209218/boxypack_bpsr2l.png",
    ),
  },
  {
    mediaFolder: "2",
    slug: "maverickmotors",
    title: "Maverickmotors",
    metaTitle: "Professional Automotive Platform Development Project",
    metaDescription:
      "Explore a modern automotive platform project built for performance, usability, and customer engagement with expert execution. Contact Us Today",
    subtitle: "Automotive digital presence",
    description:
      "Campaign and web experience for Maverickmotors, emphasizing motion, craft, and a bold identity across touchpoints.",
    year: "2024",
    role: "Design + Development",
    client: "Maverickmotors",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209251/maverik_cqgyux.png",
    ),
  },
  {
    mediaFolder: "3",
    slug: "villagerithm",
    title: "VillageRithm",
    metaTitle: "Creative Community Platform Development Project Hub",
    metaDescription:
      "Discover a community-focused digital platform designed to enhance engagement, accessibility, and user experiences. Contact Us Today",
    subtitle: "Community & platform UX",
    description:
      "Product and visual design for VillageRithm—connecting rhythm, community, and a calm, usable interface.",
    year: "2025",
    role: "Design + Development",
    client: "VillageRithm",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209268/village_etrjmz.png",
    ),
  },
  {
    mediaFolder: "4",
    slug: "webookguides",
    title: "WeBookGuides",
    metaTitle: "Top-Rated Travel Booking Platform Development Project",
    metaDescription:
      "Explore a travel booking platform designed for seamless reservations, improved user experiences, and scalable performance. Contact Us Today",
    subtitle: "Booking & marketplace UI",
    description:
      "End-to-end UX and UI for WeBookGuides: discovery, booking flows, and trust-building visuals for guides and travelers.",
    year: "2025",
    role: "Design + Development",
    client: "WeBookGuides",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209282/webook_a4hxak.png",
    ),
  },
  {
    mediaFolder: "5",
    slug: "rockstar-color-visualizer",
    title: "RockStarColorVisualizer",
    metaTitle: "Advanced Color Visualizer Software Development Project",
    metaDescription:
      "See how an interactive color visualization solution improves user engagement, customization, and decision-making. Contact Us Today",
    subtitle: "Interactive color tooling",
    description:
      "Interface and motion for RockStarColorVisualizer—making complex color choices feel fast, accurate, and expressive.",
    year: "2025",
    role: "Design + Development",
    client: "RockStarColorVisualizer",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209320/rockstar_bmagkb.png",
    ),
  },
  {
    mediaFolder: "6",
    slug: "islerocap",
    title: "IsleroCap",
    metaTitle: "Professional Financial Technology Platform Case Study",
    metaDescription:
      "Explore a financial technology project focused on usability, performance, security, and scalable digital experiences. Contact Us Today",
    subtitle: "Finance & brand systems",
    description:
      "Visual identity and digital execution for IsleroCap—precision, trust, and a refined system across web and collateral.",
    year: "2026",
    role: "Design + Development",
    client: "IsleroCap",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209324/islero_jekn97.png",
    ),
  },
  {
    mediaFolder: "7",
    slug: "alter-house",
    title: "Alter House",
    metaTitle: "Premium Real Estate Platform Development Showcase",
    metaDescription:
      "Discover a modern real estate platform built to improve property discovery, engagement, and customer experiences. Contact Us Today",
    subtitle: "Hospitality & digital presence",
    description:
      "Brand and web experience for Alter House—warm storytelling, refined typography, and booking flows that feel effortless.",
    year: "2025",
    role: "Design + Development",
    client: "Alter House",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209360/alter_zj2nzu.png",
    ),
  },
  {
    mediaFolder: "8",
    slug: "convera-hub",
    title: "Convera Hub",
    metaTitle: "Reliable Business Management Platform Project Overview",
    metaDescription:
      "View a business management platform designed to streamline operations, improve efficiency, and support growth. Contact Us Today",
    subtitle: "Collaboration & conversion platform",
    description:
      "Product UI for Convera Hub—dashboard clarity, onboarding that educates, and a scalable component system for fast iteration.",
    year: "2025",
    role: "Design + Development",
    client: "Convera Hub",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209395/convera_jwrycw.png",
    ),
  },
  {
    mediaFolder: "9",
    slug: "executiveroofcoach",
    title: "ExecutiveRoofCoach",
    metaTitle: "Expert Roofing Business Coaching Platform Development",
    metaDescription:
      "Explore a coaching platform built for roofing professionals seeking business growth, operational efficiency, and success. Contact Us Today",
    subtitle: "Executive coaching & lead generation",
    description:
      "Site and funnel design for ExecutiveRoofCoach—authority-led layout, strong CTAs, and trust signals tuned for executive audiences.",
    year: "2025",
    role: "Design + Development",
    client: "ExecutiveRoofCoach",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209400/executiveroof_rj40ol.png",
    ),
  },
  {
    mediaFolder: "10",
    slug: "franck",
    title: "Franck",
    metaTitle: "Professional Brand Development Project Case Study Hub",
    metaDescription:
      "Discover a branding-focused project showcasing creative strategy, digital innovation, and measurable business value. Contact Us Today",
    subtitle: "Brand-forward digital experience",
    description:
      "Visual identity and interface craft for Franck—bold composition, editorial rhythm, and motion that supports the narrative.",
    year: "2026",
    role: "Design + Development",
    client: "Franck",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209431/frank_ofsp3b.png",
    ),
  },
  {
    mediaFolder: "11",
    slug: "scramble",
    title: "Scramble",
    metaTitle: "Top-Rated Interactive Digital Platform Project Review",
    metaDescription:
      "See how an interactive digital platform improves engagement, user experiences, and overall business performance. Contact Us Today",
    subtitle: "Product experience & engagement",
    description:
      "UX and interface design for Scramble—playful structure, clear hierarchy, and flows that keep users moving without friction.",
    year: "2026",
    role: "Design + Development",
    client: "Scramble",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209443/scramble_rjttez.png",
    ),
  },
  {
    mediaFolder: "12",
    slug: "teledental",
    title: "Teledental",
    metaTitle: "Trusted Teledental Platform Development Project Study",
    metaDescription:
      "Explore a telehealth dental platform designed to improve patient access, communication, and service efficiency. Contact Us Today",
    subtitle: "Telehealth & patient UX",
    description:
      "End-to-end UX for Teledental—accessible scheduling, calm clinical visuals, and compliance-minded patterns patients can trust.",
    year: "2026",
    role: "Design + Development",
    client: "Teledental",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209447/teledental_qvt5r3.png",
    ),
  },
] as const;

export const PROJECT_HERO_SRCS: readonly string[] = PROJECTS.map((p) => p.heroSrc);

export const PROJECT_PDF_SRCS: readonly string[] = PROJECTS.map((p) => projectPdfPath(p.mediaFolder));

export type ProjectSlug = (typeof PROJECTS)[number]["slug"];

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug) ?? null;
}

export function getPrevNextSlugs(currentSlug: string) {
  const index = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? (PROJECTS[index - 1]?.slug ?? null) : null,
    next: index < PROJECTS.length - 1 ? (PROJECTS[index + 1]?.slug ?? null) : null,
  };
}
