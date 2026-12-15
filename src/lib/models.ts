export type Model = {
  slug: string;
  title: string;
  /** Short line used on cards */
  description: string;
  /** Longer explanation for the details block */
  whatItIs?: string;
  bestFor: string[];
  includes: string[];
  commitment?: string;
  billing?: string;
  startsFrom?: string;
  accent: string;
};

export const MODELS: Model[] = [
  {
    slug: "fixed-scope-project",
    title: "Fixed-Scope Project",
    description: "A defined build, a fixed price, and a date it finishes.",
    whatItIs:
      "You know what you need built. We scope it in writing, quote a fixed figure, and deliver against agreed milestones. Nothing changes without a written change request, so the number you approve at the start is the number you pay at the end.",
    bestFor: [
      "Websites, platforms and applications with a clear specification",
      "MVPs where the feature set is already decided",
      "Teams working to a launch date or a funding milestone",
    ],
    includes: [
      "Written scope with milestones and acceptance criteria",
      "Design and development through to launch",
      "QA and cross device testing",
      "Handover of code and documentation",
      "30 day post launch support window",
    ],
    commitment: "Single project, typically 4 to 16 weeks",
    billing: "Fixed price, paid against milestones",
    startsFrom: "Custom quote",
    accent: "from-sky-500/30 via-indigo-500/15 to-transparent",
  },
  {
    slug: "dedicated-team",
    title: "Dedicated Team",
    description: "A product squad that works only on you, month after month.",
    whatItIs:
      "A named, cross functional team that operates as your engineering department. You set the priorities, they ship against them every week. No re-quoting for each new feature and no waiting for capacity, because the team is already yours.",
    bestFor: [
      "Products with a roadmap that keeps evolving",
      "Companies that need consistent delivery rather than one off builds",
      "Teams clearing a backlog faster than they can hire for",
    ],
    includes: [
      "Named product manager and lead engineer",
      "Weekly planning, delivery and reporting cadence",
      "Roadmap and KPI alignment reviewed each month",
      "Reusable component library and documentation",
      "Direct access to the team, not a ticket queue",
    ],
    commitment: "Monthly, 3 month minimum, 30 days notice to end",
    billing: "Fixed monthly fee based on squad size",
    startsFrom: "Custom quote per month",
    accent: "from-emerald-500/30 via-teal-400/15 to-transparent",
  },
  {
    slug: "technical-leadership",
    title: "Technical Leadership",
    description: "Senior engineering direction, without hiring a CTO.",
    whatItIs:
      "A senior engineering lead who owns the technical decisions your product depends on. Architecture, stack choices, code standards, security posture, and oversight of whoever is doing the building, whether that is us, your team, or a third party.",
    bestFor: [
      "Non technical founders who need someone accountable for engineering decisions",
      "Teams whose codebase is becoming difficult to extend",
      "Companies about to hire engineers who need the structure set up first",
    ],
    includes: [
      "Architecture and technology stack decisions",
      "Code standards, review process and quality guardrails",
      "Technical due diligence and codebase audits",
      "Engineering hiring support, from role definition to interviewing",
      "Delivery oversight of internal or external development teams",
    ],
    commitment: "Monthly, 1 month minimum",
    billing: "Fixed monthly fee based on hours committed",
    startsFrom: "Custom quote per month",
    accent: "from-yellow-400/25 via-orange-400/10 to-transparent",
  },
  {
    slug: "startup-build",
    title: "Startup Build",
    description: "Idea to launched product, handled end to end.",
    whatItIs:
      "For teams starting with a concept rather than a specification. We work through validation and scope first, build the product, and get it into the hands of real users. Delivered in phases, each with its own fixed price, so you can stop or change direction between phases rather than committing everything up front.",
    bestFor: [
      "Zero to one product launches",
      "Founders who need strategy and execution from the same team",
      "Early stage companies preparing for a funding round",
    ],
    includes: [
      "Discovery, validation and scope definition",
      "Product design and user flows",
      "Full MVP build and launch",
      "Analytics and measurement set up",
      "Architecture built to extend rather than be rebuilt",
    ],
    commitment: "Phased, typically 8 to 20 weeks end to end",
    billing: "Fixed price per phase",
    startsFrom: "Custom quote",
    accent: "from-purple-600/35 via-fuchsia-500/15 to-transparent",
  },
];

export type ModelSlug = (typeof MODELS)[number]["slug"];

export function getModelBySlug(slug: string) {
  return MODELS.find((m) => m.slug === slug) ?? null;
}
