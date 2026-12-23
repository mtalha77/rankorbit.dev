/**
 * Copy + data for /dedicated-development-team and its related service pages.
 */

import type { FaqItem } from "@/components/FAQs/faq-data";

export const DEDICATED_HERO = {
  title: "Hire a Dedicated Development Team That Builds Like Your Own",
  subtitle:
    "Rank Orbit Dev assembles senior engineers into a dedicated software development team that works in your tools, overlaps with your time zone, and owns your roadmap. You ship sooner, spend less than local hiring costs, and keep full control of the product.",
  primaryCta: { label: "Book a Call", href: "/book" },
  secondaryCta: { label: "See Our Work", href: "/projects" },
} as const;

export const DEDICATED_QUICK_ANSWER = {
  title: "4 Questions Founders Ask Before They Hire",
  description: "Straight answers to help you decide",
  items: [
    {
      question: "What should we bring to scoping?",
      answer:
        "Bring your near-term roadmap, a brief overview of your tech stack, and any deadlines or dependencies that could affect delivery. That gives us enough context to recommend an initial team setup.",
    },
    {
      question: "Why not just use freelancers?",
      answer:
        "Freelancers move on and take context with them. A dedicated software development team stays, learns your codebase, and gets faster every sprint.",
    },
    {
      question: "When does a dedicated team make sense?",
      answer:
        "When your roadmap runs for months, not weeks. It suits post-MVP products, companies stuck in slow hiring, and founders who want a pod that owns releases.",
    },
    {
      question: "How fast can we start?",
      answer:
        "Most teams begin within two to four weeks of scoping. We match seniors to your stack, agree on the working rhythm, and ship in the first sprint.",
    },
  ],
} as const;

export const DEDICATED_WHAT_IS = {
  badge: "Overview",
  title: "What is a Dedicated Development Team?",
  paragraphs: [
    "A dedicated development team is a stable unit of frontend, backend, and QA engineers assigned to one client and one roadmap. They join your standups, work in your repositories, and build deep product knowledge over time.",
    "You set priorities and make the product calls. We take care of recruiting, team management, and bench cover, so delivery keeps moving when life happens.",
  ],
  points: [
    "Exclusive focus on your product",
    "Built around your process and stack",
    "Scales up or down as scope shifts",
    "Weekly delivery you can actually see",
  ],
} as const;

export const DEDICATED_WHEN = {
  badge: "Fit",
  title: "When Should You Hire a Dedicated Development Team?",
  items: [
    {
      title: "Your roadmap is clear",
      description:
        "You know what to build next quarter. What you lack is consistent senior capacity, not another one-off sprint.",
    },
    {
      title: "In-house hiring is slow and expensive",
      description:
        "Strong local engineers are scarce and costly. When you hire a dedicated development team, productive engineers join in weeks instead of quarters.",
    },
    {
      title: "You are tired of hand-offs",
      description:
        "Project-based vendors reset context every engagement. A dedicated team keeps what it learns.",
    },
    {
      title: "You are growing past the MVP",
      description:
        "The prototype proved the idea. Now you need sound architecture, reliable quality, and a team that owns releases end to end.",
    },
  ],
} as const;

export const DEDICATED_BENEFITS = {
  badge: "Benefits",
  title: "Benefits of a Dedicated Development Team",
  items: [
    {
      title: "Faster time to value",
      description:
        "Pre-vetted seniors contribute from the first sprint. No long recruiting cycle, no cold start.",
    },
    {
      title: "Lower total cost",
      description:
        "A dedicated development team delivers senior-level output without recruiting fees, benefits overhead, or idle bench time.",
    },
    {
      title: "Real product ownership",
      description:
        "The same engineers ship week after week, so quality compounds instead of restarting.",
    },
    {
      title: "Flexible capacity",
      description:
        "Add a specialist or grow the pod as your roadmap demands, without reworking your contract.",
    },
    {
      title: "Timezone overlap that works",
      description:
        "Our teams keep working hours that overlap with North America, the UK, Europe, the Gulf and Australia, so decisions do not wait overnight.",
    },
    {
      title: "Shared risk",
      description:
        "We own delivery quality, replacements, and knowledge transfer. No single person is ever a point of failure.",
    },
  ],
} as const;

export type DedicatedSubService = {
  label: string;
  href: string;
  description: string;
};

/** Related / nested service pages under Dedicated Development Team. */
export const DEDICATED_SUB_SERVICES: readonly DedicatedSubService[] = [
  {
    label: "Hire Full Stack Developers",
    href: "/hire-full-stack-developers",
    description:
      "Engineers who own a feature from API to interface and keep the architecture clean.",
  },
  {
    label: "Hire Dedicated React Developers",
    href: "/hire-react-developers",
    description:
      "Senior React engineers for product interfaces, design systems, and high-performance web apps.",
  },
  {
    label: "Next JS Development",
    href: "/next-js-development",
    description:
      "App Router, SSR and ISR platforms built for speed, Core Web Vitals and search visibility.",
  },
  {
    label: "React Development",
    href: "/react-development",
    description:
      "Component architecture, state management, and frontend craft that holds up at scale.",
  },
  {
    label: "Node JS Development",
    href: "/node-js-development",
    description:
      "APIs, services, and real-time backends with monitoring built in from day one.",
  },
  {
    label: "React Native Development",
    href: "/react-native-development",
    description:
      "Cross-platform mobile apps with shared logic and native-quality experience.",
  },
  {
    label: "Python Development",
    href: "/python-development",
    description:
      "Backend services, data pipelines and AI-ready systems that grow with you.",
  },
] as const;

export const DEDICATED_SERVICES_SECTION = {
  badge: "Services",
  title: "Our Dedicated Development Team Services",
  description:
    "Embed specialists by stack or bring in a full product pod. Every engagement starts with a clear scope and a named team.",
} as const;

export const DEDICATED_TECHNOLOGIES = {
  badge: "Stack",
  title: "Technologies We Work With",
  description:
    "Our developers work with your existing stack or help you choose technologies your team can maintain as the product grows.",
  groups: [
    {
      title: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      title: "Backend",
      items: ["Node.js", "Python", "PostgreSQL", "Redis", "GraphQL"],
    },
    {
      title: "Mobile",
      items: ["React Native", "Expo", "Flutter", "iOS", "Android"],
    },
    {
      title: "Cloud & DevOps",
      items: ["AWS", "Vercel", "Docker", "CI/CD", "Observability"],
    },
  ],
} as const;

export const DEDICATED_INDUSTRIES = {
  badge: "Industries",
  title: "Industries We Serve",
  description:
    "Our dedicated teams build software for healthcare, real estate, e-commerce, education, SaaS, and fintech businesses, from patient portals to billing platforms.",
  items: [
    { title: "Healthcare", detail: "Telehealth, patient portals, compliance-aware workflows" },
    { title: "Real Estate", detail: "Property platforms, listings, internal ops tools" },
    { title: "E-commerce", detail: "Storefronts, catalogs, checkout and retention" },
    { title: "Education", detail: "Learning platforms, admin systems, content delivery" },
    { title: "SaaS & B2B", detail: "Multi-tenant products, billing, dashboards" },
    { title: "Fintech", detail: "Secure flows, reporting, integrations" },
  ],
} as const;

export const DEDICATED_TEAM_STRUCTURE = {
  badge: "Team",
  title: "The Team",
  description:
    "At Rank Orbit Dev, our team combines creativity and technical expertise to deliver exceptional design and development solutions. We work closely together to bring innovative ideas to life.",
  roles: [
    {
      title: "Tech Lead / Architect",
      description: "Owns technical direction, reviews, and delivery quality.",
    },
    {
      title: "Frontend Engineers",
      description: "Product UI, accessibility, performance, and design-system work.",
    },
    {
      title: "Backend Engineers",
      description: "APIs, data models, integrations, and reliability.",
    },
    {
      title: "QA / Automation",
      description: "Test strategy, regression coverage, and release confidence.",
    },
    {
      title: "Product / Design (optional)",
      description: "Discovery, UX, and backlog clarity when you need it embedded.",
    },
    {
      title: "DevOps / Platform",
      description: "Environments, CI/CD, observability, and release reliability.",
    },
  ],
} as const;

export const DEDICATED_PROCESS = {
  badge: "Process",
  title: "Process",
  steps: [
    {
      number: "01",
      title: "Discover",
      description:
        "We study your goals, users, and constraints so the build starts on firm ground.",
    },
    {
      number: "02",
      title: "Design",
      description:
        "Clean, user-first interfaces that carry your brand and feel effortless.",
    },
    {
      number: "03",
      title: "Build",
      description:
        "Approved designs become fast, responsive, production-ready software.",
    },
    {
      number: "04",
      title: "Launch",
      description:
        "We test, refine, and deploy, then stay close until everything performs.",
    },
  ],
} as const;

export const DEDICATED_ENGAGEMENT = {
  badge: "Engagement",
  title: "Engagement Models",
  description:
    "Choose a dedicated development team to own a product area, add a senior engineer to your team, or build software your staff will take over.",
  models: [
    {
      title: "Full Dedicated Team",
      description:
        "Give one team responsibility for a product area.",
    },
    {
      title: "Specialist Augmentation",
      description:
        "Add senior engineering capacity where your team needs it.",
    },
    {
      title: "Build and Transfer",
      description:
        "Get the core product running, then hand it over to your team.",
    },
  ],
} as const;

export const DEDICATED_COMPARISONS = {
  staffAugmentation: {
    badge: "Compare",
    title: "Dedicated Team vs Staff Augmentation",
    description:
      "Both add capacity. The difference is who owns delivery and how much risk stays with you.",
    columns: ["Dedicated Team", "Staff Augmentation"],
    points: [
      "Shared delivery ownership with a lead",
      "A pod built for your product",
      "A unit that runs on its own",
      "Knowledge stays in a stable team",
    ],
    rows: [
      {
        label: "Ownership",
        dedicated: "Shared delivery ownership with a lead",
        other: "You manage day-to-day output",
      },
      {
        label: "Team shape",
        dedicated: "A pod built for your product",
        other: "Individuals added to your org chart",
      },
      {
        label: "Best when",
        dedicated: "You need a unit that can run on its own",
        other: "You have strong internal leadership",
      },
      {
        label: "Knowledge",
        dedicated: "Kept in a stable team",
        other: "Depends on how long people stay",
      },
    ],
  },
  inHouse: {
    badge: "Compare",
    title: "Dedicated Team vs In-House Team",
    description:
      "In-house is the long-term option. A dedicated team gives you senior output now while you decide what to hire permanently.",
    columns: ["Dedicated Team", "In-House Team"],
    points: [
      "Start in weeks, not months",
      "Flexible monthly capacity, no overhead",
      "Scale up or down with the roadmap",
      "Follows your rituals from day one",
    ],
    rows: [
      {
        label: "Time to start",
        dedicated: "Weeks",
        other: "Months of recruiting",
      },
      {
        label: "Cost profile",
        dedicated: "Flexible monthly capacity",
        other: "Salaries, benefits, and overhead",
      },
      {
        label: "Flexibility",
        dedicated: "Scales up or down with the roadmap",
        other: "Slow to resize",
      },
      {
        label: "Culture fit",
        dedicated: "Follows your rituals",
        other: "Full cultural ownership",
      },
    ],
  },
} as const;

export const DEDICATED_PRICING = {
  badge: "Pricing",
  title: "Dedicated Development Team Cost and Hiring Models",
  description:
    "Dedicated development team cost depends on role mix, seniority, and team size. We price in simple monthly models and confirm an exact quote after a short discovery call, so you never meet a surprise invoice.",
  models: [
    {
      title: "Monthly dedicated",
      detail: "One fixed monthly rate per role or pod.",
      note: "The most common choice for ongoing product work.",
    },
    {
      title: "Part-time senior",
      detail: "Fractional tech lead or specialist capacity.",
      note: "Ideal when you need direction more than headcount.",
    },
    {
      title: "Sprint-based start",
      detail: "A paid 2- to 4-week trial sprint that proves fit before a longer commitment.",
      note: "",
    },
  ],
} as const;

export const DEDICATED_CASE_STUDIES = {
  badge: "Work",
  title: "Case Studies",
  description:
    "Product work from teams that embedded with founders and operators.",
  cta: { label: "See Our Work", href: "/projects" },
  items: [
    {
      title: "Healthcare",
      summary:
        "Telehealth, patient portals and compliance-aware workflows from pods that pick up clinical context fast and ship software you own.",
      href: "/projects",
    },
    {
      title: "SaaS & B2B",
      summary:
        "Multi-tenant products, billing and dashboards built by cross-functional teams on a single backlog.",
      href: "/projects",
    },
    {
      title: "Fintech",
      summary:
        "Secure flows, reporting and integrations for financial products that must be dependable from launch day.",
      href: "/projects",
    },
  ],
} as const;

export const DEDICATED_WHY_US = {
  badge: "Why us",
  title: "Why Choose Us",
  items: [
    {
      title: "Senior-first dedicated teams",
      description:
        "Senior engineers matched to your stack join your team, not juniors learning on your budget.",
    },
    {
      title: "One team, one roadmap",
      description:
        "One team stays on your roadmap; product knowledge grows each sprint.",
    },
    {
      title: "Working hours that overlap yours",
      description:
        "Our dedicated development team overlaps your working hours, so answers come the same day.",
    },
    {
      title: "Documented hand-offs",
      description:
        "Documented code and processes, plus an optional build-and-transfer into your in-house team.",
    },
  ],
} as const;

export const DEDICATED_FAQS: readonly FaqItem[] = [
  {
    id: "how-fast",
    question: "How quickly can a dedicated development team start?",
    answer:
      "Most teams start two to four weeks after discovery. The exact date depends on role mix, stack, and how clear the brief is. A single specialist can often start sooner than a full pod.",
    defaultOpen: true,
  },
  {
    id: "who-manages",
    question: "Who manages the team day to day?",
    answer:
      "You set priorities. A tech lead on our side owns delivery quality, team rituals, and removing blockers. If you have an engineering manager, the team can report to them directly.",
  },
  {
    id: "tools",
    question: "Do you work in our tools and repos?",
    answer:
      "Yes. We join your GitHub, project tracker, and Slack or equivalent. Code stays in your repositories and environments, so you keep full access at all times.",
  },
  {
    id: "scale",
    question: "Can we scale the team up or down?",
    answer:
      "Yes. Capacity changes are planned against your roadmap and need advance notice, so knowledge transfer stays clean. Adding a specialist is usually faster than reducing a team.",
  },
  {
    id: "offshore-fit",
    question: "Is a dedicated development team right for us?",
    answer:
      "It is if you have an ongoing roadmap and want senior engineers who stay on your product. It is a poor fit if you need engineers on-site or real-time collaboration across the full working day. We set overlap hours at kickoff.",
  },
  {
    id: "vs-mvp",
    question: "Is this different from MVP Development?",
    answer:
      "Yes. MVP development is scoped to a first shippable product. A dedicated team is ongoing capacity for a living roadmap, and many clients move into one after the MVP.",
  },
  {
    id: "cost",
    question: "How much does a dedicated development team cost?",
    answer:
      "We do not publish a fixed price list, because cost depends on role mix, seniority, and team size. We quote a monthly rate per role or pod after a short discovery call. Compare it against the full cost of an in-house hire: salary, benefits, recruiting, and equipment.",
  },
  {
    id: "ip-ownership",
    question: "Who owns the code and intellectual property?",
    answer:
      "You do. Code lives in your repositories, and the work is built for you to own. Confidentiality and IP assignment terms are set out in the agreement before work begins.",
  },
  {
    id: "not-right-fit",
    question: "What happens if an engineer is not the right fit?",
    answer:
      "Tell your tech lead. We replace the engineer and handle the knowledge handover so your roadmap does not stall. A paid 2-to 4-week trial sprint also lets you test fit before a longer commitment.",
  },
];

export const DEDICATED_RELATED_SERVICES = {
  badge: "Related",
  title: "Related Services",
  items: [
    {
      label: "MVP Development",
      href: "/mvp-development",
      description: "Build a first version around the features customers need most.",
    },
    {
      label: "Engagement Models",
      href: "/models",
      description: "Compare project-based delivery, MVP builds, and dedicated teams.",
    },
    {
      label: "Contact",
      href: "/contact",
      description: "Share your roadmap, and we’ll help you decide what to build next.",
    },
  ],
} as const;

export const DEDICATED_RESOURCES = {
  badge: "Resources",
  title: "Related Resources",
  description:
    "Practical reading while you decide how to staff your next chapter.",
  items: [
    {
      label: "Case study: a full-platform team for Brello Health",
      href: "/projects/brello-health",
      meta: "Case study",
    },
    {
      label: "Case study: Snatched, a compliance-first telehealth platform",
      href: "/projects/snatched",
      meta: "Case study",
    },
    {
      label: "Project, MVP or dedicated team: compare engagement models",
      href: "/models",
      meta: "Planning",
    },
  ],
} as const;

export const DEDICATED_CONTACT_CTA = {
  badge: "Next step",
  title: "Let's Put a Team on Your Product",
  description:
    "30 minutes. One call. A tailored proposal for your dedicated software development team in your inbox the same day.",
  primaryCta: { label: "Book a Call", href: "/book" },
  secondaryCta: { label: "Contact us", href: "/contact" },
} as const;
