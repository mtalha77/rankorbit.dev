import type { FaqItem } from "@/components/FAQs/faq-data";

const faqs: FaqItem[] = [
  {
    id: "mvp-how-long",
    question: "How long does MVP development take?",
    answer:
      "Most MVPs go live in 6 to 12 weeks. One user type and no integration points to about six weeks. Payments, integrations, or role-based access push the schedule to eight to twelve weeks.",
    defaultOpen: true,
  },
  {
    id: "mvp-cost",
    question: "How much does an MVP cost?",
    answer:
      "MVP app development cost depends on scope, the number of user roles, integrations, and whether you need web, mobile, or both. A fixed-scope sprint costs less than a phased build with payments. You get a clear quote after a discovery call, before you commit.",
  },
  {
    id: "mvp-features",
    question: "How do you choose MVP features?",
    answer:
      "We map the one journey that proves your main assumption and build only that. Other ideas go into a ranked backlog, to be reviewed once real users have shown what they need.",
  },
  {
    id: "mvp-ownership",
    question: "Who owns the code and IP?",
    answer:
      "You do. Source code, designs, documents, and infrastructure accounts are yours. We work in your repositories and cloud accounts, so you can change vendors or hire in-house whenever you choose.",
  },
  {
    id: "mvp-after-launch",
    question: "Do you support the product after launch?",
    answer:
      "Yes. We monitor the release and support your first users. After that, you can keep a dedicated team iterating, or take over with full documentation and a clean handover.",
  },
  {
    id: "mvp-existing-prototype",
    question: "Can you start from a prototype or a rough idea?",
    answer:
      "Yes. A rough idea starts with a discovery sprint. An existing prototype gets a code review first, and we tell you if it needs rebuilding before production.",
  },
];

export const MVP_PAGE = {
  meta: {
    title: "MVP Development Company for Startups | Rank Orbit Dev",
    description:
      "MVP development company for founders. Senior engineers scope, build and launch a working product within weeks, including telehealth and marketplace MVPs.",
  },
  hero: {
    badge: "Services",
    title: "MVP Development Services for Startups That Need Real Users, Fast",
    subtitle:
      "RankOrbit is an MVP development company that works with founders across time zones. Senior engineers build a lean, working product and launch it within weeks.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "See Our Work", href: "/projects" },
  },
  trusted: { heading: "Trusted by Startups" },
  quickAnswer: {
    badge: "Quick Answer",
    title: "4 Questions to Ask Before Starting an MVP",
    description:
      "Work out what you need to learn and how you’ll get the first customers using it.",
    question: "What should we bring to the first scoping call?",
    answer:
      "Bring a short description of the customer problem, who experiences it, and how they solve it today. If you’ve interviewed potential customers, share what they already pay for, where they get stuck, and what they’ve tried.",
    items: [
      {
        question: "What should we bring to the first scoping call?",
        answer:
          "Bring a short description of the customer problem, who experiences it, and how they solve it today. If you’ve interviewed potential customers, share what they already pay for, where they get stuck, and what they’ve tried.",
      },
      {
        question: "Can we launch with a small pilot group?",
        answer:
          "A pilot works well when you can recruit a group that shares the same problem. Decide how they’ll get access, who will support them, and how you’ll collect feedback before opening the product to more users.",
      },
      {
        question: "Can our team handle some steps manually at first?",
        answer:
          "Some steps can stay manual during a pilot. For example, your team can review applications or match buyers with providers while the product handles intake and status updates. That lets you see where automation would save the most work.",
      },
      {
        question: "What should we track when users try the MVP?",
        answer:
          "Pick a measure tied to the main task, such as completing a booking or submitting a request. Track where users stop, then speak with a few of them to understand what got in their way.",
      },
    ],
  },
  whatIs: {
    badge: "Overview",
    title: "What Is MVP Development?",
    paragraphs: [
      "MVP development turns your product idea into a first release that solves one problem for a specific group of users. It gives you a way to see whether customers complete the main task, come back, or pay for it.",
      "We define the essential workflow, decide which features can wait, and build a codebase you can extend as you learn what users need next.",
    ],
    points: [
      "One customer problem and one complete workflow",
      "A codebase ready for production and future updates",
      "Clear measures for usage, retention, or paid conversion",
    ],
  },
  whyFirst: {
    badge: "Strategy",
    title: "Why Startups Should Build an MVP First",
    description:
      "Starting small is not thinking small. It is the most reliable way to protect your runway and decide with evidence.",
    items: [
      {
        title: "Prove demand before you spend",
        description:
          "Learn whether people want the product before you pay for features no one requested.",
      },
      {
        title: "Launch while the idea is fresh",
        description:
          "Going live in weeks, not quarters, brings in revenue and feedback earlier.",
      },
      {
        title: "Keep your runway intact",
        description:
          "A narrow scope holds monthly spend down and funds more releases before your next raise.",
      },
      {
        title: "Let user data set the roadmap",
        description:
          "What people do inside the product replaces guesswork, so features follow behavior, not opinion.",
      },
    ],
  },
  benefits: {
    badge: "Benefits",
    title: "Benefits of MVP Development for Startups",
    description:
      "A well-run MVP gives you clarity, momentum and a foundation worth building on.",
    items: [
      {
        title: "Lower upfront spend",
        description:
          "Fund only the features that test your business model. Everything else waits for evidence.",
      },
      {
        title: "Quicker launch",
        description:
          "Sprint-based delivery can put a working product in front of users within six weeks.",
      },
      {
        title: "Honest user feedback",
        description:
          "Built-in analytics and structured feedback show you what early users want fixed.",
      },
      {
        title: "A base you can grow on",
        description:
          "Clean architecture and automated tests let you scale the product without rewriting it.",
      },
      {
        title: "Priorities backed by data",
        description:
          "A backlog ranked by evidence keeps the whole team working on the next right thing.",
      },
      {
        title: "Full ownership",
        description:
          "Code, designs, and infrastructure belong to you from day one, with no vendor lock-in.",
      },
    ],
  },
  services: {
    badge: "Services",
    title: "MVP Development Services",
    description:
      "From first idea to live product, one accountable team does the work, so you are not coordinating freelancers.",
    items: [
      {
        title: "Product Discovery and Scoping",
        description:
          "Workshops, user journey mapping, and assumption testing produce a lean scope and one success metric.",
      },
      {
        title: "UX and UI Design",
        description:
          "Clickable prototypes go in front of real users before any engineering starts.",
      },
      {
        title: "Web Application Development",
        description:
          "Secure, responsive web apps built on React, Next.js, and a modern backend.",
      },
      {
        title: "Mobile App Development",
        description:
          "iOS and Android apps built once in React Native and released from one codebase.",
      },
      {
        title: "SaaS MVP Development Services",
        description:
          "Multi-tenant architecture, subscription billing, admin dashboards, and role-based access built in from the start.",
      },
      {
        title: "AI and Integration Features",
        description:
          "AI features, third-party APIs, and workflow automation added only where they earn their place.",
      },
    ],
  },
  process: {
    badge: "Process",
    title: "MVP Development Process",
    description:
      "A transparent, five-step delivery model that keeps scope tight, communication clear and releases frequent.",
    steps: [
      {
        number: "01",
        title: "Discover",
        description:
          "We agree on goals, target users, and risks, then set a lean scope, success metrics, and a realistic schedule.",
      },
      {
        number: "02",
        title: "Design",
        description:
          "We test interactive prototypes with real users first, then write production code.",
      },
      {
        number: "03",
        title: "Build",
        description:
          "Senior engineers release working increments every week, with demos, a staging site, and automated tests.",
      },
      {
        number: "04",
        title: "Launch",
        description:
          "We go live, set up analytics and monitoring, and support your first users.",
      },
      {
        number: "05",
        title: "Iterate",
        description:
          "We read the data and plan the next sprint, or hand the product to your team.",
      },
    ],
  },
  technologies: {
    badge: "Stack",
    title: "Technologies We Use",
    description:
      "We pick proven, widely supported tools, so the product ships quickly now and is easy to hire for later.",
    groups: [
      {
        title: "Frontend",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        title: "Backend",
        items: ["Node.js", "Python", "PostgreSQL", "REST and GraphQL APIs"],
      },
      {
        title: "Mobile",
        items: [
          "React Native",
          "Expo",
          "Flutter",
          "Push notifications",
          "App Store delivery",
        ],
      },
      {
        title: "Cloud and AI",
        items: [
          "AWS",
          "Vercel",
          "Docker and CI/CD",
          "OpenAI and LLM integrations",
        ],
      },
    ],
  },
  industries: {
    badge: "Industries",
    title: "Industries We Serve",
    description:
      "Our MVP development for startups covers sectors where learning quickly decides who wins.",
    items: [
      {
        title: "SaaS and B2B software",
        description:
          "Workflow tools and platforms built to win first customers and prove recurring revenue.",
      },
      {
        title: "Fintech",
        description:
          "Payments, onboarding, reporting, and customer portals with security designed in.",
      },
      {
        title: "Healthtech",
        description:
          "Tools for patients and providers built around privacy and uptime.",
      },
      {
        title: "Marketplaces and e-commerce",
        description:
          "Two-sided platforms and online stores built to solve the cold-start problem.",
      },
      {
        title: "AI-powered products",
        description:
          "Assistants and automation that make new models dependable in daily use.",
      },
      {
        title: "Education and edtech",
        description:
          "Learning products that prove engagement and retention before you invest in content.",
      },
    ],
  },
  comparison: {
    badge: "Compare",
    title: "MVP vs Full Product Development",
    description:
      "Both have a place. What changes is when you commit budget and how much evidence you have first.",
    columns: ["MVP Development", "Full Product Build"] as const,
    points: [
      "Tests your riskiest assumption with real users",
      "One core journey, essential features only",
      "Live in 6 to 12 weeks",
      "Budget tied to learning",
    ],
    rows: [
      {
        label: "Goal",
        mvp: "Test your riskiest assumption with real users",
        full: "Launch a complete, market-ready product",
      },
      {
        label: "Scope",
        mvp: "One core journey, essential features",
        full: "Wide feature set for many user types",
      },
      {
        label: "Timeline",
        mvp: "6 to 12 weeks to production",
        full: "6 to 12 months or more",
      },
      {
        label: "Budget",
        mvp: "Phased and linked to what you learn",
        full: "Large commitment made up front",
      },
      {
        label: "Risk",
        mvp: "Lower, as each decision follows feedback",
        full: "Higher, as assumptions stay untested longer",
      },
      {
        label: "Best for",
        mvp: "Early-stage startups and new product lines",
        full: "Products with proven demand",
      },
    ],
  },
  costTimeline: {
    badge: "Investment",
    title: "MVP App Development Cost and Timeline",
    description:
      "MVP app development cost depends on scope, platforms, and team size. We offer three engagement models to match your stage and budget.",
    models: [
      {
        title: "Fixed-scope MVP sprint",
        detail:
          "6 to 8 weeks for a product with one user type and a clearly defined feature list.",
        note: "Suits clear requirements and a predictable cost.",
      },
      {
        title: "Phased MVP build (most common)",
        detail:
          "8 to 12 weeks split into discovery, design, and two to three build phases.",
        note: "Suits products with integrations, payments, or several user roles.",
      },
      {
        title: "Dedicated squad",
        detail:
          "A monthly team of engineers, a designer, and a product lead working through your roadmap.",
        note: "Suits founders who plan to keep iterating after launch.",
      },
    ],
  },
  caseStudies: {
    badge: "Success Stories",
    title: "Startup Success Stories",
    description: "How lean MVPs helped founders find early traction.",
    items: [
      {
        title: "SaaS and B2B software",
        summary:
          "Platforms that landed early customers and showed recurring revenue.",
        outcome: "",
      },
      {
        title: "Fintech",
        summary:
          "Payment, onboarding, and reporting products built for production from launch day.",
        outcome: "",
      },
      {
        title: "Healthtech",
        summary:
          "Provider and patient tools launched with privacy and reliability intact.",
        outcome: "",
      },
    ],
  },
  testimonials: {
    badge: "Testimonials",
    title: "From Vision to Reality, Told by Our Clients",
    description: "What founders say after launching with RankOrbit.",
    items: [
      {
        quote:
          "They challenged our scope in the best way. We cut half our features, launched in eight weeks and learned more in a month than in the previous six.",
        name: "Amelia Hart",
        role: "Founder, B2B SaaS startup",
      },
      {
        quote:
          "The engineering quality was far above what we expected from an MVP. Investors were impressed by the product and the codebase.",
        name: "Daniel Okafor",
        role: "CEO, Fintech startup",
      },
      {
        quote:
          "Clear communication, weekly demos and no surprises. It felt like having an in-house product team without the hiring delay.",
        name: "Priya Nair",
        role: "Co-founder, AI product company",
      },
    ],
  },
  whyUs: {
    badge: "Why us",
    title: "Why Choose Us MVP Development Services",
    description: "We combine product judgement with dependable engineering.",
    items: [
      {
        title: "Senior, product-minded team",
        description:
          "Experienced engineers and designers who challenge scope and protect your priorities.",
      },
      {
        title: "Built to scale",
        description:
          "Modern architecture and automated tests let the MVP grow into the full product.",
      },
      {
        title: "Transparent delivery",
        description:
          "Weekly demos, a shared board, and honest estimates, with working hours that overlap yours.",
      },
      {
        title: "Flexible engagement",
        description:
          "Begin with one sprint, expand into a dedicated team or take the product in-house.",
      },
    ],
  },
  faqs: {
    badge: "FAQs",
    title: "Frequently Asked Questions",
    items: faqs,
  },
  relatedServices: {
    badge: "Related",
    title: "Related Services",
    items: [
      {
        label: "Dedicated Development Team",
        href: "/dedicated-development-team",
        description: "Scale beyond launch with an embedded team.",
      },
      {
        label: "Hire Full Stack Developers",
        href: "/hire-full-stack-developers",
        description:
          "Engineers who own a feature from API to interface and keep the architecture clean.",
      },
      {
        label: "Engagement Models",
        href: "/models",
        description:
          "Compare fixed-scope and team-based ways to work with us.",
      },
      {
        label: "Contact RankOrbit",
        href: "/contact",
        description:
          "Tell us about your idea and get a practical recommendation.",
      },
    ],
  },
  relatedBlogs: {
    badge: "Resources",
    title: "Related Resources",
    description:
      "Explore more of our work and thinking on building products that last.",
    items: [
      {
        label: "Project case studies",
        href: "/projects",
        meta: "Portfolio · Real products we have shipped",
      },
      {
        label: "Custom software development",
        href: "/custom-software-development",
        meta: "Service guide · Beyond the MVP",
      },
      {
        label: "Vibe code rescue",
        href: "/vibe-code-rescue",
        meta: "Guide · Turning prototypes into production",
      },
    ],
  },
  contactCta: {
    badge: "Next step",
    title: "Ready to turn your idea into a live product?",
    description:
      "Book a call with our team. We will review your idea, recommend a lean scope and share a realistic plan for launching your MVP.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "Contact us", href: "/contact" },
  },
} as const;

/** Dedicated-shaped exports so MVP sections can mirror Dedicated UI. */
export const MVP_HERO = {
  title: MVP_PAGE.hero.title,
  subtitle: MVP_PAGE.hero.subtitle,
  primaryCta: MVP_PAGE.hero.primaryCta,
  secondaryCta: MVP_PAGE.hero.secondaryCta,
} as const;

export const MVP_QUICK_ANSWER = {
  badge: "Quick Questions",
  title: MVP_PAGE.quickAnswer.title,
  description: MVP_PAGE.quickAnswer.description,
  items: MVP_PAGE.quickAnswer.items,
} as const;

export const MVP_WHAT_IS = {
  badge: MVP_PAGE.whatIs.badge,
  title: MVP_PAGE.whatIs.title,
  paragraphs: MVP_PAGE.whatIs.paragraphs,
  points: MVP_PAGE.whatIs.points,
} as const;

export const MVP_WHY_FIRST = {
  badge: MVP_PAGE.whyFirst.badge,
  title: MVP_PAGE.whyFirst.title,
  items: MVP_PAGE.whyFirst.items.slice(0, 4),
} as const;

export const MVP_BENEFITS = {
  badge: MVP_PAGE.benefits.badge,
  title: MVP_PAGE.benefits.title,
  items: MVP_PAGE.benefits.items,
} as const;

export const MVP_SERVICES_SECTION = {
  badge: MVP_PAGE.services.badge,
  title: MVP_PAGE.services.title,
  description: MVP_PAGE.services.description,
} as const;

export const MVP_SERVICES = MVP_PAGE.services.items.map((item, index) => ({
  label: item.title,
  href: `#mvp-service-${index}`,
  description: item.description,
}));

export const MVP_PROCESS = {
  badge: MVP_PAGE.process.badge,
  title: MVP_PAGE.process.title,
  steps: MVP_PAGE.process.steps,
} as const;

export const MVP_TECHNOLOGIES = {
  badge: MVP_PAGE.technologies.badge,
  title: MVP_PAGE.technologies.title,
  description: MVP_PAGE.technologies.description,
  groups: MVP_PAGE.technologies.groups,
} as const;

export const MVP_INDUSTRIES = {
  badge: MVP_PAGE.industries.badge,
  title: MVP_PAGE.industries.title,
  description: MVP_PAGE.industries.description,
  items: MVP_PAGE.industries.items.map((item) => ({
    title: item.title,
    detail: item.description,
  })),
} as const;

export const MVP_PRICING = {
  badge: MVP_PAGE.costTimeline.badge,
  title: MVP_PAGE.costTimeline.title,
  description: MVP_PAGE.costTimeline.description,
  models: MVP_PAGE.costTimeline.models,
} as const;

export const MVP_CASE_STUDIES = {
  badge: MVP_PAGE.caseStudies.badge,
  title: MVP_PAGE.caseStudies.title,
  description: MVP_PAGE.caseStudies.description,
  cta: { label: "See Our Work", href: "/projects" },
  items: MVP_PAGE.caseStudies.items.map((item) => ({
    title: item.title,
    summary: item.summary,
    href: "/projects",
  })),
} as const;

export const MVP_WHY_US = {
  badge: MVP_PAGE.whyUs.badge,
  title: MVP_PAGE.whyUs.title,
  items: MVP_PAGE.whyUs.items,
} as const;

export const MVP_FAQS = MVP_PAGE.faqs.items;

export const MVP_RELATED_SERVICES = {
  badge: MVP_PAGE.relatedServices.badge,
  title: MVP_PAGE.relatedServices.title,
  items: MVP_PAGE.relatedServices.items.slice(0, 3),
} as const;

export const MVP_RESOURCES = {
  badge: MVP_PAGE.relatedBlogs.badge,
  title: MVP_PAGE.relatedBlogs.title,
  description: MVP_PAGE.relatedBlogs.description,
  items: MVP_PAGE.relatedBlogs.items,
} as const;
