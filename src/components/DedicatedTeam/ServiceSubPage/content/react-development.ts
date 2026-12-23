import type { ServiceSubPageContent } from "../types";
import { blogLink } from "./shared";

export const reactDevelopmentContent: ServiceSubPageContent = {
  slug: "react-development",
  meta: {
    title: "React Development Services | Rank Orbit Dev",
    description:
      "React development services for startups and SaaS teams. We build React web apps customers like using and your engineers can keep extending.",
  },
  hero: {
    badge: "Dedicated Development Team",
    title: "React JS Development Service for Scalable, Maintainable Products",
    subtitle:
      "Our dedicated React JS development team designs and builds React web apps that customers like using and your engineers can keep extending, from the first prototype to a long-running platform.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "See Our Work", href: "/projects" },
  },
  quickAnswer: {
    badge: "Quick Answer",
    title: "4 Questions That Might Be Useful for You",
    description: "Decide what to build first and what your team can reuse.",
    question: "What should we build in the first release?",
    answer:
      "Start with one workflow users need to complete, such as submitting a claim or reviewing a fleet exception. We map the steps, data, and permissions that workflow needs, then scope the screens around it.",
    items: [
      {
        question: "What should we build in the first release?",
        answer:
          "Start with one workflow users need to complete, such as submitting a claim or reviewing a fleet exception. We map the steps, data, and permissions that workflow needs, then scope the screens around it.",
      },
      {
        question: "Can we add React to just one part of our site?",
        answer:
          "A dashboard, configurator, or form can often be built in React while the rest of your site stays in place. We check how that feature will share sign-in, navigation, and data with the existing site.",
      },
      {
        question: "Can you work from our existing designs?",
        answer:
          "Share your Figma files or component library so we can see what’s ready to build. We flag missing states early, including empty tables, failed submissions, and mobile layouts that need a different treatment.",
      },
      {
        question: "Can we use sample data while our API is being built?",
        answer:
          "Your frontend can move ahead with sample data once both teams agree on what the API will return. We use those examples to build and review screens, then test the workflows against the live integration.",
      },
    ],
  },
  about: {
    badge: "About This Service",
    title: "React projects built for year two, not just launch day",
    paragraphs: [
      "Plenty of teams can ship a React demo. The real test comes a year later, when many developers are working in the same screens. As a React JS development company, we set conventions, architecture, and patterns before the first feature is written.",
      "Every sprint ends with something stakeholders can click and test. Quality checks run automatically, and we add modules or server rendering only when the evidence calls for it.",
    ],
    points: [
      "Interface architecture agreed before feature work starts",
      "Typed components with usage and accessibility notes",
      "Automated quality checks on every pull request",
      "A clear route to scale through modules or server rendering",
    ],
  },
  whyChooseService: {
    badge: "Why React Development",
    title: "What a professional React build gives you",
    description:
      "React remains the most widely adopted interface library, and the right team makes that popularity work for you.",
    items: [
      {
        title: "Large talent pool",
        description:
          "React is widely known, so new hires get up to speed in the codebase quickly. That lowers your long-term staffing risk.",
      },
      {
        title: "Reusable components",
        description:
          "Screens built from tested components take days instead of weeks and behave the same way everywhere.",
      },
      {
        title: "Rich ecosystem",
        description:
          "Mature libraries for routing, forms, charts, tables, and animation let us build complex features without starting from scratch.",
      },
      {
        title: "Responsive by design",
        description:
          "Layouts adapt from phones to wide monitors, and the same logic can later drive a React Native app.",
      },
    ],
  },
  features: {
    badge: "What You Get",
    title: "React applications we deliver",
    description:
      "Each build is scoped to your product. These are the React capabilities we cover most often.",
    items: [
      {
        title: "Single-page applications",
        description:
          "React web app development for fast, app-like products with client-side routing, offline-friendly caching, and smooth transitions.",
      },
      {
        title: "Admin dashboards",
        description:
          "React dashboard development for data-heavy control panels, with sortable tables, filters, charts, and permission-based navigation.",
      },
      {
        title: "Design systems",
        description:
          "Token-driven component libraries with documentation, so product teams build faster and stay consistent.",
      },
      {
        title: "Real-time interfaces",
        description:
          "Live updates, shared editing, and notifications over WebSockets or server-sent events.",
      },
      {
        title: "Complex forms and workflows",
        description:
          "Multi-step forms with validation, autosave, and conditional logic that people can finish without getting stuck.",
      },
      {
        title: "Progressive web apps",
        description:
          "Installable, dependable apps with service workers and push notifications for returning users.",
      },
    ],
  },
  technologies: {
    badge: "Technology Stack",
    title: "React tooling we trust",
    description: "A practical stack chosen for stability and delivery speed.",
    groups: [
      {
        title: "Language and build",
        items: ["React", "TypeScript", "Vite", "Webpack", "ESLint"],
      },
      {
        title: "UI and styling",
        items: ["Tailwind CSS", "Radix UI", "MUI", "Framer Motion", "Storybook"],
      },
      {
        title: "Data and forms",
        items: [
          "TanStack Query",
          "React Hook Form",
          "Zod",
          "GraphQL",
          "WebSockets",
        ],
      },
      {
        title: "Testing and release",
        items: ["Vitest", "Cypress", "Chromatic", "GitHub Actions", "Sentry"],
      },
    ],
  },
  process: {
    badge: "Our Process",
    title: "How we deliver React projects",
    description:
      "A short, structured path from first conversation to productive pull requests.",
    steps: [
      {
        number: "01",
        title: "Discovery workshops",
        description:
          "Short, focused sessions with your stakeholders to map user journeys, constraints, integrations, and success metrics.",
      },
      {
        number: "02",
        title: "Architecture and prototype",
        description:
          "A clickable prototype and written architecture notes confirm the direction before heavy development starts.",
      },
      {
        number: "03",
        title: "Sprint delivery",
        description:
          "Two-week sprints put tested features on a staging site, with demos and a backlog you can see.",
      },
      {
        number: "04",
        title: "Hardening",
        description:
          "Accessibility audits, load tests, a security review, and browser checks get the product ready for real traffic.",
      },
      {
        number: "05",
        title: "Launch and evolve",
        description:
          "Production monitoring and a prioritized backlog keep the product improving after release.",
      },
    ],
  },
  industries: {
    badge: "Industries",
    title: "Where our React work shows up",
    description:
      "The same engineering standards apply across very different industries.",
    items: [
      {
        title: "Logistics",
        description:
          "Tracking dashboards, dispatch tools, and driver interfaces that update in real time.",
      },
      {
        title: "Insurance",
        description:
          "Quote journeys, policy portals, and claims workflows with careful validation and clear guidance.",
      },
      {
        title: "Energy and utilities",
        description:
          "Monitoring consoles that show large time-series data clearly and respond quickly.",
      },
      {
        title: "Human resources",
        description:
          "Employee portals, onboarding flows, and performance tools that work across large organizations.",
      },
      {
        title: "Nonprofit and public sector",
        description:
          "Accessible, inclusive interfaces that meet strict standards and serve varied audiences.",
      },
      {
        title: "Retail and commerce",
        description:
          "Catalog browsers, account areas, and merchandising tools built for conversion and daily operations.",
      },
    ],
  },
  engagement: {
    badge: "Engagement Models",
    title: "Ways to engage our React team",
    description:
      "Choose the structure that matches your internal capacity and timeline.",
    items: [
      {
        title: "Full product build",
        description:
          "We take your product from concept to launch with a complete team and a shared roadmap.",
      },
      {
        title: "Team extension",
        description:
          "React engineers join your squads and work in your processes and repositories.",
      },
      {
        title: "React JS consulting services",
        description:
          "A short review of your existing React codebase with a prioritized plan, plus hands-on fixes if you want them.",
      },
      {
        title: "Staff augmentation",
        description:
          "Add React capacity for one sprint cycle or longer, with clear reporting and easy scaling up or down.",
      },
    ],
  },
  pricing: {
    badge: "Pricing",
    title: "Pricing for React development",
    description:
      "Every estimate is written, itemized, and tied to the scope we agree on.",
    models: [
      {
        title: "Dedicated team",
        detail: "Monthly fee for the agreed squad",
        note: "Predictable spend for long-running products, with the option to change team size on notice.",
      },
      {
        title: "Fixed project (Most common)",
        detail: "Milestone-based pricing",
        note: "Suited to stable scope, with payments tied to delivered work.",
      },
      {
        title: "Audit package",
        detail: "One-off fixed fee",
        note: "A concise review of architecture, performance, and tests, delivered with a practical roadmap.",
      },
    ],
  },
  caseStudies: {
    badge: "Case Studies",
    title: "React projects we have shipped",
    description: "Two client products built in React by our team.",
    items: [
      {
        slug: "teledental",
        title: "Teledental",
        summary:
          "A virtual dental clinic built from scratch in React: patient and dentist onboarding, dashboards, on-demand video visits and payments.",
        outcome: "Live in five months, delivered across ten approved milestones.",
      },
      {
        slug: "maverickmotors",
        title: "Maverick Motors",
        summary:
          "Full-stack polish across every page for an online-only car dealership in Texas, built with React and Tailwind CSS, followed by a four-page redesign from new Figma files.",
        outcome: "Four key pages redesigned and polished for three screen sizes, leading to a second contract.",
      },
    ],
  },
  testimonials: {
    badge: "Testimonials",
    title: "What clients say about our React work",
    description: "Feedback from product and engineering leaders we have worked with.",
    items: [],
  },
  whyChooseUs: {
    badge: "Why Rank Orbit Dev",
    title: "Why work with our React team",
    description: "A React team that takes ownership of what ships to your users.",
    items: [
      {
        title: "Transparent delivery",
        description:
          "You can see the backlog, the staging site, and the metrics at any time. No hidden work, no vague status reports.",
      },
      {
        title: "Engineering standards",
        description:
          "Typed code, reviews, automated tests, and documentation are part of every estimate, not optional extras.",
      },
      {
        title: "Built to hand over",
        description:
          "Your developers can take ownership at any stage, backed by clear docs and a structured knowledge transfer.",
      },
      {
        title: "Open communication",
        description:
          "Weekly updates, a shared board and direct access to the React engineers on your build, so progress and risks are never a surprise.",
      },
    ],
  },
  faqs: {
    badge: "FAQs",
    title: "React development frequently asked questions",
    items: [
      {
        id: "react-dev-timeline",
        question: "How long does it take to build a React web app?",
        answer:
          "A first release usually takes eight to sixteen weeks, depending on integrations and design complexity. Bigger products are split into phases so users get something useful early, and you receive a written timeline estimate after discovery.",
        defaultOpen: true,
      },
      {
        id: "react-dev-typescript",
        question: "Do you build with TypeScript?",
        answer:
          "Yes, it is our default. Types catch many bugs before release, improve editor support, and make large codebases easier to change. On older JavaScript projects, we adopt TypeScript step by step, one file at a time.",
      },
      {
        id: "react-dev-existing",
        question: "Can you improve an existing React codebase?",
        answer:
          "Yes. We start with a short audit of structure, dependencies, performance, and tests, then agree on a prioritized plan. Many clients have us refactor the riskiest areas while their own team keeps shipping features.",
      },
      {
        id: "react-dev-seo",
        question: "Is React good for SEO-sensitive sites?",
        answer:
          "It can be, with the right setup. A purely client-rendered app can be harder for search engines to read, so for public pages we add server rendering or use Next.js. Internal tools and dashboards rarely need it.",
      },
      {
        id: "react-dev-quality",
        question: "How do you ensure quality?",
        answer:
          "Quality checks run automatically on every pull request, and every change goes through code review. We write tests alongside features, use typed code, and demo each sprint on a staging site. Before launch, we run accessibility, load, security, and browser checks.",
      },
      {
        id: "react-dev-support",
        question: "Do you provide support after launch?",
        answer:
          "Yes. We monitor the product in production and keep a prioritized backlog of fixes and improvements. You can keep the dedicated team on a monthly basis, scale it down, or hand everything to your own developers with documentation and a structured knowledge transfer.",
      },
    ],
  },
  relatedServices: {
    badge: "Related Services",
    title: "Explore related services",
    items: [
      {
        label: "Dedicated Development Team",
        href: "/dedicated-development-team",
        description: "Cross-functional pods built around your roadmap.",
      },
      {
        label: "Next JS Development",
        href: "/next-js-development",
        description: "Fast, SEO-ready web apps built on Next.js.",
      },
      {
        label: "React Native Development",
        href: "/react-native-development",
        description: "iOS and Android apps from one shared codebase.",
      },
    ],
  },
  relatedBlogs: {
    badge: "Resources",
    title: "Helpful guides",
    description: "Reading to help you plan your React project.",
    items: [
      blogLink(
        "Case study: Teledental, a virtual dental clinic in React",
        "/projects/teledental",
        "Case study",
      ),
      blogLink(
        "Case study: Maverick Motors online dealership",
        "/projects/maverickmotors",
        "Case study",
      ),
      blogLink(
        "Scope your React project",
        "/scope",
        "Planning",
      ),
    ],
  },
  contactCta: {
    badge: "Get Started",
    title: "Ready to build with React?",
    description:
      "Tell us what you are building in React and when you need it. We will propose a team shape and share a realistic plan within days.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
};
