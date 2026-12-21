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

/** The case study PDF for a project, or null when the project has no PDF (empty mediaFolder). */
export function projectPdf(project: { mediaFolder: string }): string | null {
  return project.mediaFolder ? projectPdfPath(project.mediaFolder) : null;
}


/** Project categories, used to group case studies and link them from related pages. */
export const PROJECT_CATEGORIES = {
  healthcare: { label: "Healthcare & telehealth" },
  saas: { label: "SaaS platforms" },
  marketplaces: { label: "Marketplaces" },
  ecommerce: { label: "E-commerce & checkout" },
  "mobile-apps": { label: "Mobile apps" },
  fintech: { label: "Fintech" },
  "ai-products": { label: "AI products" },
  websites: { label: "Websites & redesigns" },
} as const;

export type ProjectCategory = keyof typeof PROJECT_CATEGORIES;

export const PROJECTS = [
  {
    mediaFolder: "",
    slug: "brello-health",
    categories: ["healthcare", "ecommerce"] as ProjectCategory[],
    title: "Brello Health",
    metaTitle: "Brello Health Telehealth Platform | Rank Orbit Dev",
    metaDescription:
      "How Rank Orbit Dev’s dedicated team runs Brello Health’s telehealth platform end to end, with under-3-minute response on live issues.",
    subtitle: "Full-platform engineering partner",
    description:
      "A dedicated full-stack team working with Brello’s CEO and CTO across backend, frontend, Stripe and marketing pages, with under-3-minute response on live issues.",
    year: "2026",
    role: "Full-Stack Team",
    client: "Brello Health",
    agency: "RankOrbit",
    heroSrc: "/projects/covers/brello.webp",
  },
  {
    mediaFolder: "",
    slug: "snatched",
    categories: ["healthcare", "ecommerce"] as ProjectCategory[],
    title: "Snatched",
    metaTitle: "Snatched Telehealth Platform Case Study | Rank Orbit Dev",
    metaDescription:
      "How Rank Orbit Dev engineers Snatched’s telehealth platform: role-based admin, audit logs and a HIPAA check on every release.",
    subtitle: "Compliance-first telehealth platform",
    description:
      "Built from scratch for a LegitScript-certified telehealth brand: role-based admin, team invitations, audit logs and staging-first releases with a HIPAA check.",
    year: "2026",
    role: "Full-Stack Engineering",
    client: "Snatched",
    agency: "RankOrbit",
    heroSrc: "/projects/covers/snatched.webp",
  },
  {
    mediaFolder: "12",
    slug: "teledental",
    categories: ["healthcare", "marketplaces"] as ProjectCategory[],
    title: "Teledental",
    metaTitle: "Teledental Virtual Dental Clinic | Rank Orbit Dev",
    metaDescription:
      "How Rank Orbit Dev built Teledental’s virtual dental clinic from scratch in five months: dashboards, video visits and payments.",
    subtitle: "Telehealth & patient UX",
    description:
      "A virtual dental clinic built from scratch in React: patient and dentist onboarding, dashboards, on-demand video visits and payments.",
    year: "2025",
    role: "Design + Development",
    client: "Teledental",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209447/teledental_qvt5r3.png",
    ),
  },
  {
    mediaFolder: "",
    slug: "caro-health",
    categories: ["healthcare", "saas"] as ProjectCategory[],
    title: "Caro Health",
    metaTitle: "Caro Health Membership Platform | Rank Orbit Dev",
    metaDescription:
      "How Rank Orbit Dev built Caro Health’s membership platform in about three months: $0 virtual visits, referrals, payments and analytics in one product.",
    subtitle: "Healthcare membership platform",
    description:
      "One web platform for a nationwide healthcare membership: instant sign-up, care access by plan, virtual visits, referrals and an analytics dashboard.",
    year: "2026",
    role: "Design + Development",
    client: "Caro Health",
    agency: "RankOrbit",
    heroSrc: "/projects/covers/caro-health.webp",
  },
  {
    mediaFolder: "",
    slug: "araya",
    categories: ["healthcare", "saas"] as ProjectCategory[],
    title: "Araya",
    metaTitle: "Araya Multi-Tenant Healthcare Platform | Rank Orbit Dev",
    metaDescription:
      "How Rank Orbit Dev built Araya: a multi-tenant healthcare platform with insurance verification, checkout and automated patient follow-up texts.",
    subtitle: "Multi-tenant healthcare operations",
    description:
      "A fully working MVP built from scratch on a cloud-ready microservices stack: organizations and locations, insurance verification, checkout and post-discharge follow-up texts.",
    year: "2025",
    role: "Full-Stack Development",
    client: "SapientLogic",
    agency: "RankOrbit",
    heroSrc: "/projects/covers/araya.webp",
  },
  {
    mediaFolder: "7",
    slug: "alter-house",
    categories: ["saas", "ecommerce"] as ProjectCategory[],
    title: "ALTR HOUSE",
    metaTitle: "ALTR HOUSE Custom Sewing Pattern SaaS | Rank Orbit Dev",
    metaDescription:
      "How Rank Orbit Dev built ALTR HOUSE, a platform that turns body measurements into made-to-measure sewing patterns, launched to paying subscribers.",
    subtitle: "Made-to-measure pattern platform",
    description:
      "The full ALTR HOUSE platform: a pattern generation engine, user accounts, the Design Studio and checkout, launched to paying subscribers.",
    year: "2026",
    role: "Full Platform Build",
    client: "ALTR HOUSE",
    agency: "RankOrbit",
    heroSrc: "/projects/covers/altr-house.webp",
  },
  {
    mediaFolder: "",
    slug: "task",
    categories: ["marketplaces", "mobile-apps", "ai-products"] as ProjectCategory[],
    title: "TASK",
    metaTitle: "TASK AI Marketplace App Case Study | Rank Orbit Dev",
    metaDescription:
      "How Rank Orbit Dev built TASK, an iOS and Android marketplace where AI plans brand campaigns and taskers prove the work, with 758 tests.",
    subtitle: "AI-assisted task marketplace",
    description:
      "Backend, admin dashboard and mobile app for a marketplace on iOS and Android, with AI campaign proposals and a two-way sync with partner platform RankBell.",
    year: "2026",
    role: "Full-Stack Development",
    client: "TASK",
    agency: "RankOrbit",
    heroSrc: "/projects/covers/task.webp",
  },
  {
    mediaFolder: "",
    slug: "quatta",
    categories: ["mobile-apps", "fintech", "ai-products"] as ProjectCategory[],
    title: "Quatta",
    metaTitle: "Quatta 4.9-Star Fintech App in Flutter | Rank Orbit Dev",
    metaDescription:
      "How Rank Orbit Dev built Quatta in Flutter: a Money Health Score, daily missions and an AI assistant, rated 4.9 out of 5 from 124 App Store ratings.",
    subtitle: "Fintech mobile app",
    description:
      "A Flutter app that scores financial health and assigns daily missions, with an AI assistant, subscriptions and a coaching dashboard. Rated 4.9 on the App Store.",
    year: "2026",
    role: "Mobile + Web Development",
    client: "Quatta",
    agency: "RankOrbit",
    heroSrc: "/projects/covers/quatta.webp",
  },
  {
    mediaFolder: "2",
    slug: "maverickmotors",
    categories: ["websites", "marketplaces"] as ProjectCategory[],
    title: "Maverick Motors",
    metaTitle: "Maverick Motors Online Dealership UI | Rank Orbit Dev",
    metaDescription:
      "How Rank Orbit Dev polished every page of Maverick Motors’ online dealership, front end to backend, then rebuilt four key pages.",
    subtitle: "Online dealership UI & redesign",
    description:
      "Full-stack polish across every page for an online-only car dealership in Texas, working alongside its other teams, followed by a four-page redesign from new Figma files.",
    year: "2025",
    role: "Full-Stack Polish + Redesign",
    client: "Maverick Motors",
    agency: "RankOrbit",
    heroSrc: heroImg(
      "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209251/maverik_cqgyux.png",
    ),
  },
  {
    mediaFolder: "1",
    slug: "boxypack",
    categories: ["ecommerce", "websites"] as ProjectCategory[],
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
    mediaFolder: "3",
    slug: "villagerithm",
    categories: ["websites"] as ProjectCategory[],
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
    categories: ["marketplaces", "websites"] as ProjectCategory[],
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
    categories: ["websites"] as ProjectCategory[],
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
    categories: ["fintech", "websites"] as ProjectCategory[],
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
    mediaFolder: "8",
    slug: "convera-hub",
    categories: ["saas"] as ProjectCategory[],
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
    categories: ["websites"] as ProjectCategory[],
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
    categories: ["websites"] as ProjectCategory[],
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
    categories: ["websites"] as ProjectCategory[],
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
] as const;

export const PROJECT_HERO_SRCS: readonly string[] = PROJECTS.map((p) => p.heroSrc);

export const PROJECT_PDF_SRCS: readonly string[] = PROJECTS.flatMap((p) => (p.mediaFolder ? [projectPdfPath(p.mediaFolder)] : []));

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

/** Projects in a category, in portfolio order (case studies first). */
export function getProjectsByCategory(category: ProjectCategory) {
  return PROJECTS.filter((p) => p.categories.includes(category));
}

/** Other projects that share a category with this one, most shared categories first. */
export function getRelatedProjects(slug: string, limit = 3) {
  const current = PROJECTS.find((p) => p.slug === slug);
  if (!current) return [];
  return PROJECTS.filter((p) => p.slug !== slug)
    .map((p) => ({ p, shared: p.categories.filter((c) => current.categories.includes(c)).length }))
    .filter((x) => x.shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map((x) => x.p);
}

/**
 * Case studies linked from each service page in its "Our work" section.
 * Technology pages list only projects built with that technology.
 */
export const SERVICE_PAGE_WORK: Record<string, string[]> = {
  "/custom-software-development": ["brello-health", "teledental", "araya", "caro-health", "alter-house", "task"],
  "/industries/healthcare-software-development": ["teledental", "brello-health", "snatched", "caro-health", "araya"],
  "/industries": ["brello-health", "snatched", "teledental", "caro-health", "araya", "quatta"],
  "/mvp-development": ["araya", "task", "quatta", "alter-house"],
  "/dedicated-development-team": ["brello-health", "snatched", "araya"],
  "/hire-full-stack-developers": ["brello-health", "snatched", "araya"],
  "/react-development": ["teledental", "maverickmotors"],
  "/hire-react-developers": ["teledental", "maverickmotors"],
  "/next-js-development": ["araya"],
  "/node-js-development": ["araya"],
};
