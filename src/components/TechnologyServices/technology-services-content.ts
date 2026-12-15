/**
 * Copy + card data for homepage “Technology Services Built for Your Vision”
 * (Figma Rank-Dev). Titles/copy seeded from CSD `service-cards.tsx`.
 */

export const TECH_SERVICES_BADGE = "Services";

export const TECH_SERVICES_HEADING_LEAD = "Technology Services Built for";
export const TECH_SERVICES_HEADING_ACCENT = "Your Vision";

export const TECH_SERVICES_DESCRIPTION =
  "From product design to development, we bring together the right expertise and technology to turn complex ideas into scalable digital solutions.";

export type TechnologyServiceIconId =
  | "code"
  | "rocket"
  | "users"
  | "dashboard"
  | "layers"
  | "ai"
  | "rescue";

export type TechnologyService = {
  id: string;
  title: string;
  description: string;
  icon: TechnologyServiceIconId;
  /** Featured green gradient card (Figma first tile). */
  featured?: boolean;
  /** Static selected outline (Figma MVP tile). */
  selected?: boolean;
};

export const TECHNOLOGY_SERVICES: readonly TechnologyService[] = [
  {
    id: "crm",
    title: "Custom CRM & Internal Tools",
    description:
      "Replace messy spreadsheets and disconnected tools with one private system built around your workflow.",
    icon: "code",
  },
  {
    id: "mvp",
    title: "MVPs & New Products",
    description:
      "Turn your validated idea into a live, revenue-generating product without the headache of hiring an in-house team.",
    icon: "rocket",
    selected: true,
  },
  {
    id: "saas",
    title: "SaaS Platforms",
    description:
      "Multi-user platforms ready for paying customers, with secure automated billing and a rock-solid architecture.",
    icon: "users",
  },
  {
    id: "portals",
    title: "Client Portals & Dashboards",
    description:
      "Give clients a self-serve portal to track status, submit requests, and take action without back-and-forth emails.",
    icon: "dashboard",
  },
  {
    id: "automation",
    title: "Workflow Automation",
    description:
      "Automate approvals, hand-offs, and repetitive data entry so your team stops losing billable hours moving information between systems.",
    icon: "layers",
  },
  {
    id: "ai",
    title: "AI Agents & Workflows",
    description:
      "Integrate practical AI into your business processes to draft, summarize, flag errors, and trigger tasks automatically, while you stay in control.",
    icon: "ai",
  },
  {
    id: "rescue",
    title: "Code Rescue & Modernization",
    description:
      "Re-engineer software you’ve outgrown, scale past no-code limits, or finish builds that previous contractors left incomplete.",
    icon: "rescue",
  },
] as const;
