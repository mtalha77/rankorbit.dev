import type { ServiceSubPageContent } from "../types";
import { blogLink } from "./shared";

export const aiMvpDevelopmentContent: ServiceSubPageContent = {
  slug: "ai-mvp-development",
  meta: {
    title: "AI MVP Development Company | Rank Orbit Dev",
    description:
      "AI MVP development for US founders: a first version tested on real cases, with answer logs, a human review step and a spending cap per user. From $5,000.",
  },
  hero: {
    badge: "AI MVP Development",
    title: "AI MVP Development That Holds Up on Real Inputs",
    subtitle:
      "Rank Orbit Dev builds the first version of AI products for US founders. Every AI feature is scored against a test set of real cases before launch, every answer is logged, a person reviews output where a mistake is costly, and each user has a spending cap. Projects start at $5,000. You own the code.",
    primaryCta: { label: "Scope your AI product", href: "/scope" },
    secondaryCta: { label: "See the TASK project", href: "/projects/task" },
  },
  quickAnswer: {
    badge: "Quick Answer",
    title: "4 Questions Founders Ask Before an AI MVP",
    description: "Short answers before you book a call.",
    question: "How long does it take to build an AI MVP?",
    answer:
      "A single-workflow MVP with one user type takes 3 to 6 weeks. A multi-role MVP with payments, integrations or role-based access takes 6 to 12 weeks. AI features usually add about two weeks, which covers the test set, the review step and the cost controls.",
    items: [
      {
        question: "How long does it take to build an AI MVP?",
        answer:
          "A single-workflow MVP with one user type takes 3 to 6 weeks. A multi-role MVP with payments, integrations or role-based access takes 6 to 12 weeks. AI features usually add about two weeks, which covers the test set, the review step and the cost controls.",
      },
      {
        question: "How much does an AI MVP cost?",
        answer:
          "Our projects start at $5,000 and our rates run from $50 to $99 an hour. The price depends on how many AI features, user roles and integrations the first version needs. You get a written scope and estimate in one to two weeks.",
      },
      {
        question: "How do you stop the AI giving wrong answers?",
        answer:
          "Before launch we collect real cases from you, agree what a good answer looks like for each, and score the AI against that set. Where a wrong answer would be costly, a person approves the output before it reaches the user.",
      },
      {
        question: "How do you keep the AI bill under control?",
        answer:
          "Every user has a spending cap, so one heavy user cannot run up the bill. Every prompt and answer is logged, so you can see what each feature costs and where to trim.",
      },
    ],
  },
  about: {
    badge: "About This Service",
    title: "An AI product is only as good as its worst real input",
    paragraphs: [
      "Most AI demos work on five hand-picked examples. The trouble starts when real users send messy, incomplete or unexpected inputs. That is why we do not treat the AI as finished when the demo looks right. We treat it as finished when it passes a test set built from your real cases.",
      "The same team builds the rest of the product around the AI: sign-up, roles, payments, the admin dashboard and the mobile or web app. TASK and Quatta, two of the AI products we have shipped, are live on the App Store with AI working inside a complete product.",
    ],
    points: [
      "A test set of real cases, scored before launch",
      "A log of every prompt and every answer",
      "A human review step where a mistake is costly",
      "A spending cap per user",
    ],
  },
  whyChooseService: {
    badge: "How We Build AI",
    title: "Four checks on every AI build",
    description:
      "These are part of every AI project we take on. They are what separates a demo from a product people can rely on.",
    items: [
      {
        title: "Test set of real cases",
        description:
          "We gather real examples from you and agree on what a good answer is for each one. The AI is scored against that set before launch and again after every change.",
      },
      {
        title: "Logs of every AI answer",
        description:
          "Every prompt and answer is recorded. When a user reports a bad result, we can see exactly what the AI was given and what it returned.",
      },
      {
        title: "Human review step",
        description:
          "Where a wrong answer costs money or trust, a person approves the AI output before it goes out.",
      },
      {
        title: "Spending cap per user",
        description:
          "Each user has a limit on AI usage, so your monthly AI bill stays predictable as you grow.",
      },
    ],
  },
  features: {
    badge: "What We Build",
    title: "AI products and features we build",
    description:
      "Each project is scoped around your product. These are the AI builds we are asked for most.",
    items: [
      {
        title: "AI assistants inside an app",
        description:
          "An assistant that answers from your own knowledge base, like the one in Quatta's fintech app for iOS and Android.",
      },
      {
        title: "AI that plans or recommends",
        description:
          "AI that turns raw data into a plan a customer can act on. In TASK, it turns keyword data into a priced campaign plan a brand can publish.",
      },
      {
        title: "Document and compliance tools",
        description:
          "AI that reads, checks and drafts documents for regulated teams, with a person approving the result.",
      },
      {
        title: "AI concierge and planning apps",
        description:
          "Consumer apps where the AI guides a user through a booking, a trip or a daily routine.",
      },
      {
        title: "AI for operations",
        description:
          "Internal platforms where AI takes over repetitive steps and staff handle approvals and exceptions.",
      },
      {
        title: "AI added to an existing product",
        description:
          "One AI feature added to a product you already run, tested and capped like a new build.",
      },
    ],
  },
  technologies: {
    badge: "Technology",
    title: "The stack behind our AI builds",
    description: "Chosen per project, set up in accounts you own.",
    groups: [
      {
        title: "AI layer",
        items: [
          "LLM API (OpenAI or Anthropic)",
          "LangChain",
          "PostgreSQL + pgvector",
          "Prompt and response caching",
        ],
      },
      {
        title: "Web and mobile",
        items: ["Next.js", "React", "React Native", "Flutter"],
      },
      {
        title: "Backend",
        items: ["Python (FastAPI)", "Node.js", "REST APIs", "Background queues"],
      },
      {
        title: "Quality and cost",
        items: [
          "Test set of real cases",
          "Answer logs",
          "Human review step",
          "Spending cap per user",
        ],
      },
    ],
  },
  process: {
    badge: "Our Process",
    title: "How an AI MVP runs",
    description: "From first call to a launched product with the same team.",
    steps: [
      {
        number: "01",
        title: "Scope (1 to 2 weeks)",
        description:
          "Users, the core flow, and the one job the AI must do well. You get a written scope and estimate.",
      },
      {
        number: "02",
        title: "Build the test set",
        description:
          "We collect real cases from you and agree what a good answer looks like before any AI work starts.",
      },
      {
        number: "03",
        title: "Build in short sprints",
        description:
          "Working software on a staging site with demos, and the AI scored against the test set as it changes.",
      },
      {
        number: "04",
        title: "Review step and caps",
        description:
          "The human review step, the answer logs and the per-user spending cap are switched on and checked before launch.",
      },
      {
        number: "05",
        title: "Launch and support",
        description:
          "Monitoring, fixes and new features with the same team.",
      },
    ],
  },
  industries: {
    badge: "Who We Build For",
    title: "Teams we build AI products for",
    description: "Different products, the same four checks.",
    items: [
      {
        title: "AI-powered products",
        description:
          "Founders whose whole product is the AI, such as 1BagNomad, which plans expeditions with AI, and Carl App, an AI concierge.",
      },
      {
        title: "Marketplaces",
        description:
          "Two-sided products where AI does the planning in the middle, as in the TASK marketplace for brands and taskers.",
      },
      {
        title: "Fintech",
        description:
          "Consumer finance apps with an AI assistant, such as Quatta on iOS and Android.",
      },
      {
        title: "Healthcare",
        description:
          "Regulated teams that need AI with a compliance trail, such as MedDox AI, an AI regulatory compliance platform. Patient data is kept out of tools that will not sign a BAA.",
      },
      {
        title: "Legal and professional services",
        description:
          "Operations platforms where AI handles routine work, such as the Rich Moffett platform for court reporting operations.",
      },
      {
        title: "SaaS",
        description:
          "Software companies adding one AI feature to a product their customers already use.",
      },
    ],
  },
  engagement: {
    badge: "Engagement Models",
    title: "Ways to work with us",
    description: "Pick the structure that matches your stage.",
    items: [
      {
        title: "AI MVP build",
        description:
          "A first version scoped around one job the AI must do well, plus the product around it.",
      },
      {
        title: "AI feature for a live product",
        description:
          "One AI feature added to the product you already run, with the same test set, logs, review step and cap.",
      },
      {
        title: "Dedicated team",
        description:
          "Engineers who join your team monthly to keep building after the first version is live.",
      },
      {
        title: "Audit and rescue",
        description:
          "A review of an AI app that works in a demo and fails with real users, with a fix-or-rebuild recommendation.",
      },
    ],
  },
  pricing: {
    badge: "Pricing",
    title: "Pricing for an AI MVP",
    description:
      "Our projects start at $5,000 and our rates run from $50 to $99 an hour. A scoping call turns your requirements into a written estimate.",
    models: [
      {
        title: "Fixed project (Most common)",
        detail: "From $5,000, milestone-based",
        note: "Suited to an MVP or a defined release, with payments tied to delivered work.",
      },
      {
        title: "Dedicated team",
        detail: "Monthly fee for the agreed team",
        note: "For live AI products that need continuous engineering.",
      },
      {
        title: "Audit",
        detail: "One-off fixed fee",
        note: "A written review of an existing AI app with a prioritized plan.",
      },
    ],
  },
  caseStudies: {
    badge: "Case Studies",
    title: "AI products we have shipped",
    description: "Three of the AI products our team has built.",
    items: [
      {
        slug: "task",
        title: "TASK",
        summary:
          "A marketplace on iOS and Android where AI turns keyword data into a priced campaign plan for brands, backed by 758 automated tests.",
        outcome: "",
      },
      {
        slug: "quatta",
        title: "Quatta",
        summary:
          "A fintech app for iOS and Android with a Money Health Score, daily missions and an AI assistant with a knowledge base. Rated 4.9 on the App Store.",
        outcome: "",
      },
      {
        title: "MedDox AI",
        summary:
          "An AI regulatory compliance platform that brings healthcare, AI and compliance together in one product.",
        outcome: "",
      },
    ],
  },
  testimonials: {
    badge: "Testimonials",
    title: "What clients say",
    description: "",
    items: [],
  },
  whyChooseUs: {
    badge: "Why Rank Orbit Dev",
    title: "Why founders choose us for AI",
    description: "AI that is live in real products, and a process you can see.",
    items: [
      {
        title: "AI already in production",
        description:
          "TASK and Quatta are live on the App Store with our AI features inside them.",
      },
      {
        title: "The whole product, not just the AI",
        description:
          "One team builds the AI, the app, the payments and the admin dashboard.",
      },
      {
        title: "You own everything",
        description:
          "The code, designs and cloud accounts are yours from day one.",
      },
      {
        title: "Transparent delivery",
        description:
          "A staging site, weekly demos and a visible backlog, so you always know where the build stands.",
      },
    ],
  },
  faqs: {
    badge: "FAQs",
    title: "AI MVP development frequently asked questions",
    items: [
      {
        id: "ai-mvp-timeline",
        question: "How long does it take to build an AI MVP?",
        answer:
          "A single-workflow MVP with one user type takes 3 to 6 weeks. A multi-role MVP with payments, integrations or role-based access takes 6 to 12 weeks. AI features usually add about two weeks, which covers the test set, the review step and the cost controls.",
        defaultOpen: true,
      },
      {
        id: "ai-mvp-cost",
        question: "How much does an AI MVP cost?",
        answer:
          "Our projects start at $5,000 and our rates run from $50 to $99 an hour. The price depends on how many AI features, user roles and integrations the first version needs. You get a written scope and estimate in one to two weeks.",
      },
      {
        id: "ai-mvp-accuracy",
        question: "How do you know the AI is good enough to launch?",
        answer:
          "We agree on a test set of real cases with you before the AI work starts, including what a good answer looks like for each case. The AI is scored against that set before launch and after every change, so the decision rests on results you can see.",
      },
      {
        id: "ai-mvp-wrong-answers",
        question: "What happens when the AI gets something wrong?",
        answer:
          "Where a wrong answer would be costly, a person approves the output before it reaches the user. Every prompt and answer is logged, so a reported problem can be traced and added to the test set.",
      },
      {
        id: "ai-mvp-running-cost",
        question: "Will the AI bill grow out of control as we get users?",
        answer:
          "Each user has a spending cap, and the logs show what every feature costs. That keeps the monthly AI bill predictable as usage grows.",
      },
      {
        id: "ai-mvp-models",
        question: "Which AI model do you use?",
        answer:
          "It is chosen per project. We build on hosted models from providers such as OpenAI or Anthropic through their APIs, set up in accounts you own.",
      },
      {
        id: "ai-mvp-existing-product",
        question: "Can you add AI to a product we already have?",
        answer:
          "Yes. We add one AI feature at a time to a live product, with the same test set, answer logs, review step and spending cap as a new build.",
      },
      {
        id: "ai-mvp-ownership",
        question: "Do we own the code?",
        answer:
          "Yes. The code, designs and cloud accounts are yours from day one.",
      },
    ],
  },
  relatedServices: {
    badge: "Related Services",
    title: "Explore related services",
    items: [
      {
        label: "MVP Development",
        href: "/mvp-development",
        description: "A new idea to a first version, in 3 to 12 weeks.",
      },
      {
        label: "Custom Software Development",
        href: "/custom-software-development",
        description: "A full product or internal system for a running business.",
      },
      {
        label: "Vibe Code Rescue",
        href: "/vibe-code-rescue",
        description: "Fix or finish an app that is already built.",
      },
    ],
  },
  relatedBlogs: {
    badge: "Resources",
    title: "Helpful guides",
    description: "Reading to help you plan a first version.",
    items: [
      blogLink(
        "How Long Does It Take to Build an MVP?",
        "/blog/how-long-to-build-an-mvp",
        "Guide",
      ),
      blogLink(
        "How Much Does MVP Development Cost?",
        "/blog/mvp-development-cost",
        "Guide",
      ),
      blogLink("Scope your AI product", "/scope", "Planning"),
    ],
  },
  contactCta: {
    badge: "Get Started",
    title: "Ready to build your AI product?",
    description:
      "Tell us what the AI needs to do and for whom. You get a written scope and estimate in one to two weeks.",
    primaryCta: { label: "Scope your AI product", href: "/scope" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
};
