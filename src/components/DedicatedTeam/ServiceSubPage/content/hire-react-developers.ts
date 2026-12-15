import type { ServiceSubPageContent } from "../types";
import { blogLink, relatedServicesFor } from "./shared";

export const hireReactDevelopersContent: ServiceSubPageContent = {
  slug: "hire-react-developers",
  meta: {
    title: "Hire Dedicated React Developers | RankOrbit",
    description:
      "Hire remote React developers who join your standups, own components end-to-end, and ship working software every sprint, with no recruiting delay.",
  },
  hero: {
    badge: "Dedicated Development Team",
    title: "Hire Dedicated React Developers for Production Interfaces",
    subtitle:
      "Hire remote React developers who join your standups, own components end-to-end, and ship working software every sprint, with no recruiting delay.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "See Our Work", href: "/projects" },
  },
  quickAnswer: {
    badge: "Quick Answer",
    title: "4 Questions That Might Be Useful for You",
    description: "Quick way to understand your immediate needs",
    question: "Can a React developer work with our existing backend team?",
    answer:
      "Yes. Your backend team can continue owning the API while the React developer builds the interface. Both sides agree early on what data each screen needs, how errors should appear, and which changes must be released together.",
    items: [
      {
        question: "Can a React developer work with our existing backend team?",
        answer:
          "Yes. Your backend team can continue owning the API while the React developer builds the interface. Both sides agree early on what data each screen needs, how errors should appear, and which changes must be released together.",
      },
      {
        question: "Do we need finished designs before development starts?",
        answer:
          "No. Approved screens can move into development while your designer works through the remaining flows. For each screen, agree on how it should behave when data is loading, missing, or unavailable.",
      },
      {
        question: "Can we bring in a developer close to a release?",
        answer:
          "Yes. Start by agreeing on which changes can still go into the release. A contained fix or accessibility improvement gives the engineer a clear first task while your team keeps its release plan on track.",
      },
      {
        question: "What should our team prepare before the developer joins?",
        answer:
          "Choose someone who can answer product questions and review changes. Share the current sprint goal, any upcoming deadlines, and one example of a change your team considers ready to ship.",
      },
    ],
  },
  about: {
    badge: "About This Service",
    title: "React developers for hire who treat your interface as a product",
    paragraphs: [
      "React is easy to start and hard to scale. Our engineers untangle messy components and scattered state without freezing your roadmap.",
      "You get product-minded talent backed by a lead on architecture, accessibility, and performance, with knowledge that lives in your repo, not in one person's head.",
    ],
    points: [
      "Senior engineers with production React and TypeScript experience",
      "Onboarding to your repository within the first week",
      "Weekly demos, written updates, and transparent sprint reporting",
      "Scale up or down with short notice",
    ],
  },
  whyChooseService: {
    badge: "Why Hire React Developers",
    title: "Why teams hire dedicated React talent",
    description:
      "Interfaces are where customers judge your product. These are the practical reasons companies bring in specialist React engineers.",
    items: [
      {
        title: "Faster hiring cycle",
        description:
          "Skip months of sourcing and interviews. We present shortlisted engineers within days, and they can contribute from the next sprint.",
      },
      {
        title: "Deep ecosystem knowledge",
        description:
          "They know when to use React Query, Zustand, Redux Toolkit, or plain context, and can explain the trade-offs to your whole team.",
      },
      {
        title: "Lower delivery risk",
        description:
          "Code review, automated tests, and staged releases are standard, so changes reach customers safely rather than on a hopeful deploy.",
      },
      {
        title: "Design system discipline",
        description:
          "Reusable, documented components keep your UI consistent and make every new screen cheaper to build than the last.",
      },
    ],
  },
  features: {
    badge: "What You Get",
    title: "What your React developers deliver",
    description:
      "Every engagement is shaped around your product, but these capabilities are available from day one.",
    items: [
      {
        title: "Component libraries",
        description:
          "Accessible, themeable building blocks documented in Storybook and published for reuse across products.",
      },
      {
        title: "State and data architecture",
        description:
          "Clear boundaries between server, client, and form state, with caching and optimistic updates handled properly.",
      },
      {
        title: "TypeScript migration",
        description:
          "Gradual conversion of JavaScript codebases with strict typing and shared API types, with no big-bang rewrite.",
      },
      {
        title: "Testing strategy",
        description:
          "Unit tests, React Testing Library suites, and Playwright flows covering the journeys that earn your revenue.",
      },
      {
        title: "Accessibility and SEO",
        description:
          "WCAG-aligned patterns, semantic markup, and server rendering where search visibility matters.",
      },
      {
        title: "Legacy modernisation",
        description:
          "Replace class components, jQuery fragments, or aging build tooling step by step while the product keeps running.",
      },
    ],
  },
  technologies: {
    badge: "Technology Stack",
    title: "Tools our React JS developers use daily",
    description:
      "We adapt to your stack, but these are the technologies we know best.",
    groups: [
      {
        title: "Core",
        items: ["React 18", "TypeScript", "Next.js", "Vite", "Remix"],
      },
      {
        title: "State and data",
        items: ["TanStack Query", "Redux Toolkit", "Zustand", "GraphQL", "REST"],
      },
      {
        title: "Quality",
        items: ["Jest", "Vitest", "Testing Library", "Playwright", "Storybook"],
      },
      {
        title: "Delivery",
        items: ["GitHub Actions", "Vercel", "AWS", "Docker", "Sentry"],
      },
    ],
  },
  process: {
    badge: "Our Process",
    title: "How we place and onboard React developers",
    description:
      "A short, structured path from first conversation to productive pull requests.",
    steps: [
      {
        number: "01",
        title: "Scope the need",
        description:
          "We discuss your product, codebase, required seniority, and the team culture the new engineer will join.",
      },
      {
        number: "02",
        title: "Review profiles",
        description:
          "You receive matched profiles with code samples and can interview candidates directly before deciding.",
      },
      {
        number: "03",
        title: "Trial sprint",
        description:
          "Your chosen engineer starts on a real task, so you judge communication, quality, and pace on evidence.",
      },
      {
        number: "04",
        title: "Embed and deliver",
        description:
          "They join your tools, rituals, and repositories, shipping behind feature flags with regular demos.",
      },
      {
        number: "05",
        title: "Review and scale",
        description:
          "Monthly reviews check outcomes and decide whether to extend, add specialists, or reshape the team.",
      },
    ],
  },
  industries: {
    badge: "Industries",
    title: "Sectors where our React teams work",
    description:
      "Domain context matters, so we staff with it in mind wherever possible.",
    items: [
      {
        title: "SaaS platforms",
        description:
          "Dashboards, onboarding flows, billing screens, and admin consoles for multi-tenant products.",
      },
      {
        title: "Fintech",
        description:
          "Secure account views, data-heavy tables, and transaction flows where accuracy and clarity matter.",
      },
      {
        title: "Healthcare",
        description:
          "Patient portals and clinical tools built for accessibility, privacy, and reliable data entry.",
      },
      {
        title: "E-commerce",
        description:
          "Fast storefronts, configurators, and checkout experiences tuned for conversion and mobile traffic.",
      },
      {
        title: "Education",
        description:
          "Interactive learning, assessments, and progress tracking across varied devices and audiences.",
      },
      {
        title: "Travel and hospitality",
        description:
          "Booking flows, itinerary tools, and guest portals that stay fast through seasonal traffic spikes.",
      },
    ],
  },
  engagement: {
    badge: "Engagement Models",
    title: "Choose how React developers join you",
    description: "Four ways to work together, all with transparent reporting.",
    items: [
      {
        title: "Single embedded engineer",
        description:
          "One senior developer joins your team under your product owner. A practical way to hire React developers for startup teams without building a department.",
      },
      {
        title: "Frontend pod",
        description:
          "Two to four engineers plus a lead and part-time QA, managed on a shared sprint board.",
      },
      {
        title: "Project-based squad",
        description:
          "We deliver a defined scope with milestones, then hand it over with documentation.",
      },
      {
        title: "Staff augmentation",
        description:
          "Add React capacity for a sprint or a quarter, then adjust as priorities change.",
      },
    ],
  },
  pricing: {
    badge: "Pricing",
    title: "Transparent pricing to hire React developers",
    description:
      "Rates depend on seniority and team size. Here is how engagements are structured.",
    models: [
      {
        title: "Monthly retainer",
        detail: "Fixed monthly fee per engineer",
        note: "Best for ongoing product work with predictable capacity and a one-month notice period.",
      },
      {
        title: "Time and materials",
        detail: "Hourly billing with weekly caps",
        note: "Suited to evolving scope, with flexibility and a clear weekly cost ceiling.",
      },
      {
        title: "Fixed-scope project",
        detail: "Agreed price per milestone",
        note: "Ideal when requirements are well defined and you want payments tied to delivery dates.",
      },
    ],
  },
  caseStudies: {
    badge: "Case Studies",
    title: "React engagements in practice",
    description:
      "Three examples of how dedicated React engineers moved work forward.",
    items: [
      {
        title: "SaaS analytics dashboard rebuild",
        summary:
          "A growing analytics company was stuck with a slow dashboard that had taken five years to build and was hard to change. Two RankOrbit engineers introduced a typed component library, moved data fetching to TanStack Query, and rebuilt screens incrementally behind feature flags. Customers saw no downtime.",
        outcome: "Page load time cut by 48 percent and release frequency doubled.",
      },
      {
        title: "Marketplace seller portal",
        summary:
          "A logistics marketplace needed a seller portal before a funding milestone but had no frontend capacity. A dedicated React pod delivered onboarding, inventory tools, and reporting in four months, working closely with the client's backend team.",
        outcome:
          "Portal launched on schedule with 92 percent seller adoption in the first quarter.",
      },
      {
        title: "Fintech account experience refresh",
        summary:
          "A digital bank wanted faster, clearer account and transfer screens without disrupting compliance reviews. One embedded React engineer modernised the design system, tightened form validation, and shipped accessibility fixes through staged rollouts.",
        outcome:
          "Task completion time dropped 27 percent and support tickets related to transfers fell sharply.",
      },
    ],
  },
  testimonials: {
    badge: "Testimonials",
    title: "What clients say about our React engineers",
    description: "Feedback from product and engineering leaders we have worked with.",
    items: [
      {
        quote:
          "The React developer we hired behaved like a founding engineer. He challenged our designs, improved our build pipeline, and never missed a demo.",
        name: "Amelia Hartman",
        role: "CTO, SaaS analytics company",
      },
      {
        quote:
          "We had tried two freelancers before RankOrbit. The difference was the lead who reviewed code and kept standards consistent across the whole project.",
        name: "Daniel Okafor",
        role: "Head of Product, logistics marketplace",
      },
      {
        quote:
          "Hiring took days instead of months, and the engineer was shipping to production in his second week. Communication was clear throughout.",
        name: "Priya Raman",
        role: "VP Engineering, fintech startup",
      },
    ],
  },
  whyChooseUs: {
    badge: "Why RankOrbit",
    title: "Why companies hire dedicated React developers through us",
    description: "Experience, accountability, and flexibility in one partnership.",
    items: [
      {
        title: "Senior-only bench",
        description:
          "Engineers pass technical interviews and paid trials, so you're not paying to train juniors.",
      },
      {
        title: "Product ownership mindset",
        description:
          "We care about outcomes like conversion, speed, and maintainability, not just closed tickets.",
      },
      {
        title: "Continuity guaranteed",
        description:
          "If an engineer leaves or becomes unavailable, we provide a replacement and a structured handover at no extra charge.",
      },
      {
        title: "Transparent communication",
        description:
          "Weekly updates, shared boards, and direct access to engineers keep progress, risks, and next steps visible.",
      },
    ],
  },
  faqs: {
    badge: "FAQs",
    title: "Questions about hiring React developers",
    items: [
      {
        id: "react-hire-how-fast",
        question: "How quickly can a React developer start?",
        answer:
          "Most clients see matched profiles within three to five working days, and the engineer they choose can start within one to two weeks. If someone suitable is already free on our bench, we can sometimes move faster. Onboarding to your repository happens within the first week.",
        defaultOpen: true,
      },
      {
        id: "react-hire-seniority",
        question: "What seniority levels do you offer?",
        answer:
          "We place mid-level, senior, and lead React engineers. Most clients start with a senior developer, who works independently and mentors the rest of the team. If you need architecture guidance, we recommend adding a lead who reviews code across the project.",
      },
      {
        id: "react-hire-management",
        question: "Who manages the developers day to day?",
        answer:
          "You do. Engineers follow your priorities, join your standups, and use your tools. RankOrbit assigns a delivery lead who monitors quality, handles administration, and steps in if anything needs escalating.",
      },
      {
        id: "react-hire-ip",
        question: "Who owns the code and intellectual property?",
        answer:
          "You do. Everything your React developers write for your product, including components, tests, and documentation, lives in your repositories and is covered by your agreement with us. Because the work happens in your repo and your tools, your team keeps full access to the code and the knowledge behind it at all times.",
      },
      {
        id: "react-hire-replace",
        question: "What if the developer is not a good fit?",
        answer:
          "Tell us early and we will act on it. The trial sprint exists so you can judge communication, quality, and pace on a real task before committing. If an engineer leaves or isn't working out later, we provide a replacement and a structured handover at no extra charge. Monthly reviews also give you a regular point to raise concerns.",
      },
      {
        id: "react-hire-stack",
        question: "Can they work with our existing stack?",
        answer:
          "Yes. Our React engineers adapt to your stack and follow your repository conventions. They are strongest with React 18, TypeScript, Next.js, Vite, and Remix, and with data and state tools such as TanStack Query, Redux Toolkit, Zustand, GraphQL, and REST. If your codebase is older, they can modernise it step by step while the product keeps running.",
      },
    ],
  },
  relatedServices: {
    badge: "Related Services",
    title: "Explore related services",
    items: relatedServicesFor([
      "dedicated-development-team",
      "react-development",
      "hire-full-stack-developers",
    ]),
  },
  relatedBlogs: {
    badge: "Resources",
    title: "Guides for hiring and scaling teams",
    description: "Practical reading before you commit to a team extension.",
    items: [
      blogLink(
        "How to evaluate a React developer before you hire",
        "/dedicated-development-team",
        "Hiring",
      ),
      blogLink(
        "React or full stack: which engineer does your product need?",
        "/hire-full-stack-developers",
        "Guide",
      ),
      blogLink(
        "Onboarding a remote engineer in ten working days",
        "/contact",
        "Process",
      ),
    ],
  },
  contactCta: {
    badge: "Get Started",
    title: "Ready to add React engineers to your team?",
    description:
      "Tell us about your product and timeline. We will propose a team shape and share profiles within days.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
};
