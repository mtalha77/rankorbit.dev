import type { ServiceSubPageContent } from "../types";
import { blogLink, relatedServicesFor } from "./shared";

export const hireFullStackDevelopersContent: ServiceSubPageContent = {
  slug: "hire-full-stack-developers",
  meta: {
    title: "Hire Full Stack Developers | Dedicated Engineers | RankOrbit",
    description:
      "Hire full stack developers who own features from database to browser. RankOrbit places senior engineers who ship complete, tested product increments every sprint.",
  },
  hero: {
    badge: "Dedicated Development Team",
    title: "Hire Dedicated Full Stack Developers Who Own Features End to End",
    subtitle:
      "One engineer, one accountable owner. Our dedicated full-stack developers model the data, build the API, shape the interface, and handle deployment, so features reach customers faster.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "See Our Work", href: "/projects" },
  },
  quickAnswer: {
    badge: "Quick Answer",
    title: "4 Questions That Might Be Useful for You",
    description: "Quick way to understand your immediate needs",
    question: "What should I share before the first call?",
    answer:
      "Share your current stack, the stage of your product, and the first outcome you need from a developer. A short description of one feature or bottleneck gives us enough context to start the conversation.",
    items: [
      {
        question: "What should I share before the first call?",
        answer:
          "Share your current stack, the stage of your product, and the first outcome you need from a developer. A short description of one feature or bottleneck gives us enough context to start the conversation.",
      },
      {
        question: "Can I interview the developer before deciding?",
        answer:
          "Yes. You meet shortlisted engineers and can talk through their past projects. Bring a problem from your roadmap so you can hear how each candidate would approach the work and explain their decisions.",
      },
      {
        question: "What should we assign in the first week?",
        answer:
          "Start with a small fix or improvement your team can review quickly. It gives the developer a reason to run the product locally, learn how your team reviews code, and see how changes reach staging.",
      },
      {
        question: "Who sets priorities after the developer joins?",
        answer:
          "In an embedded engagement, your product lead sets priorities and the developer works within your team’s process. A product pod owns an agreed area of the roadmap and runs its own sprint cadence.",
      },
    ],
  },
  about: {
    badge: "About This Service",
    title: "Generalists with real depth on both sides of the stack",
    paragraphs: [
      "Real depth on both sides of the stack means production databases, authentication, queues, and polished interfaces, not a frontend engineer who can write one basic endpoint.",
      "Ideal when you hire a full stack developer for a startup whose product changes weekly. One engineer ships the model and the screen in one afternoon, with senior review and a path to specialists later.",
    ],
    points: [
      "Hands-on experience across databases, APIs, interfaces, and deployment",
      "Responsibility for complete features instead of isolated tickets",
      "A senior lead reviews architecture on every engagement",
      "Room to grow into specialist roles as the product matures",
    ],
  },
  whyChooseService: {
    badge: "Why Hire Full Stack Developers",
    title: "The advantages of end-to-end ownership",
    description:
      "Full stack talent is especially valuable when you need momentum and clear accountability.",
    items: [
      {
        title: "Fewer handoffs",
        description:
          "A feature travels from idea to production with one owner, so the delays and lost context between frontend and backend teams never appear.",
      },
      {
        title: "Lower headcount cost",
        description:
          "One strong generalist covers work that would normally need two or three specialists, a good fit for early budgets and lean roadmaps.",
      },
      {
        title: "Faster prototyping",
        description:
          "Test an idea with a real database and a working interface within weeks, then harden it instead of rebuilding from a throwaway demo.",
      },
      {
        title: "Consistent architecture",
        description:
          "Shared types, validation, and naming across client and server limit drift and keep the codebase readable for anyone who joins later.",
      },
    ],
  },
  features: {
    badge: "What You Get",
    title: "Capabilities our full stack engineers bring",
    description:
      "Expect production habits across the whole delivery path, not only feature code.",
    items: [
      {
        title: "Data modelling",
        description:
          "Relational and document schemas built for growth, with migrations, indexing, and backup routines from day one.",
      },
      {
        title: "API design",
        description:
          "Documented REST or GraphQL APIs with input validation, versioning, and clear, predictable error handling.",
      },
      {
        title: "Authentication and permissions",
        description:
          "Secure sign-in, role-based access, session handling, and audit trails that fit your compliance requirements.",
      },
      {
        title: "Responsive interfaces",
        description:
          "Fast, accessible screens built on modern component frameworks and tested across browsers and devices.",
      },
      {
        title: "Cloud deployment",
        description:
          "Containerized services, infrastructure as code, and automated pipelines with staging environments and rollback paths.",
      },
      {
        title: "Monitoring and support",
        description:
          "Logs, alerts, and dashboards that catch problems before your customers notice them.",
      },
    ],
  },
  technologies: {
    badge: "Technology Stack",
    title: "Full-stack tooling we know well",
    description:
      "Proven combinations, including the MERN stack, that balance speed today with maintainability later.",
    groups: [
      {
        title: "Frontend",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite"],
      },
      {
        title: "Backend",
        items: ["Node.js", "NestJS", "Python", "Django", "FastAPI"],
      },
      {
        title: "Data",
        items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Elasticsearch"],
      },
      {
        title: "Infrastructure",
        items: ["AWS", "Docker", "Terraform", "GitHub Actions", "Datadog"],
      },
    ],
  },
  process: {
    badge: "Our Process",
    title: "From first call to shipping features",
    description:
      "A lightweight path designed to get a productive engineer into your team quickly.",
    steps: [
      {
        number: "01",
        title: "Discovery call",
        description:
          "We look at your product stage, stack, team structure, and the first outcomes you expect from a new engineer.",
      },
      {
        number: "02",
        title: "Match and interview",
        description:
          "You meet shortlisted engineers, talk through their past projects, and test their thinking in a practical conversation.",
      },
      {
        number: "03",
        title: "Onboarding week",
        description:
          "Access, environments, and documentation are set up so your engineer can run the product locally and ship a small fix.",
      },
      {
        number: "04",
        title: "Feature ownership",
        description:
          "They own a full slice of the roadmap, with code review and a demo at the end of every sprint.",
      },
      {
        number: "05",
        title: "Grow and refine",
        description:
          "Each month we assess impact and advise whether to add specialists, shift focus, or keep the team unchanged.",
      },
    ],
  },
  industries: {
    badge: "Industries",
    title: "Where full stack teams create the most value",
    description:
      "Products that change quickly and need one team to hold the whole system.",
    items: [
      {
        title: "Early-stage startups",
        description:
          "Launch an MVP on real infrastructure, then iterate on customer feedback without rebuilding the foundation.",
      },
      {
        title: "Internal tools",
        description:
          "Replace spreadsheets and manual processes with secure workflow apps your staff will actually use.",
      },
      {
        title: "Marketplaces",
        description:
          "Two-sided platforms where listings, payments, messaging, and admin tools have to evolve together.",
      },
      {
        title: "Professional services",
        description:
          "Client portals, scheduling, document sharing, and billing systems shaped around how your firm works.",
      },
      {
        title: "Media and publishing",
        description:
          "Content platforms with editorial workflows, subscriptions, and performance tuned for a growing audience.",
      },
      {
        title: "Healthcare operations",
        description:
          "Scheduling, patient intake, and staff tools that need secure data handling and dependable, clear UX.",
      },
    ],
  },
  engagement: {
    badge: "Engagement Models",
    title: "Flexible ways to bring engineers on board",
    description:
      "Pick the model that fits your stage and management capacity.",
    items: [
      {
        title: "Embedded developer",
        description:
          "A dedicated full-stack engineer joins your existing team and takes direction from your product lead.",
      },
      {
        title: "Product pod",
        description:
          "Two full-stack engineers, a lead, and a designer own a product area and run their own sprint cadence.",
      },
      {
        title: "MVP build",
        description:
          "A time-boxed engagement that delivers a launch-ready first version, with optional ongoing support afterward.",
      },
      {
        title: "Staff augmentation",
        description:
          "Add an offshore full-stack development team for a set period, then extend or scale down as needs shift.",
      },
    ],
  },
  pricing: {
    badge: "Pricing",
    title: "Clear commercial terms",
    description:
      "Rates reflect seniority and scope. You will get a written estimate after our first conversation.",
    models: [
      {
        title: "Hourly flexible",
        detail: "Billed on tracked hours",
        note: "Useful for part-time capacity or short bursts when you need engineering without a full-time commitment.",
      },
      {
        title: "Dedicated monthly",
        detail: "Fixed fee per engineer each month",
        note: "Steady cost for continuous roadmap work, with simple scaling up or down on notice.",
      },
      {
        title: "Milestone based",
        detail: "Payment tied to delivered scope",
        note: "Best for clearly defined builds such as an MVP, with acceptance criteria agreed up front.",
      },
    ],
  },
  caseStudies: {
    badge: "Case Studies",
    title: "full-stack delivery examples",
    description: "How end-to-end ownership changed outcomes for three clients.",
    items: [
      {
        title: "Appointment platform MVP",
        summary:
          "A healthcare startup needed a clinic booking platform before its pilot began. Two RankOrbit full-stack engineers designed the schema and built scheduling logic, reminder notifications, and a clinic dashboard, then deployed to a secure cloud environment with automated backups.",
        outcome: "MVP live in eleven weeks and adopted by six pilot clinics.",
      },
      {
        title: "Internal operations portal",
        summary:
          "A manufacturing firm tracked orders across spreadsheets and email. One dedicated developer mapped the workflow, built an order tracking system with role-based access, and connected it to their accounting software without interrupting daily operations.",
        outcome: "Order processing time fell by 60 percent and manual errors nearly disappeared.",
      },
      {
        title: "Marketplace launch sprint",
        summary:
          "A two-sided marketplace had listings, payments, and messaging scattered across separate prototypes. A RankOrbit product pod unified the stack, shipped a production MVP, and handed over documentation so the client team could own the next features.",
        outcome: "First paying transactions within twelve weeks of kickoff.",
      },
    ],
  },
  testimonials: {
    badge: "Testimonials",
    title: "Clients on working with our full stack engineers",
    description: "Comments from founders and technical leaders.",
    items: [
      {
        quote:
          "Our RankOrbit engineer built the database, the API, and the whole admin interface. Having one person who understood everything saved us months.",
        name: "Marcus Lindqvist",
        role: "Founder, healthtech startup",
      },
      {
        quote:
          "They asked the right questions about our process before writing code, and the portal they delivered matched how our team actually works.",
        name: "Sofia Alvarez",
        role: "Operations Director, manufacturing company",
      },
      {
        quote:
          "Clear weekly updates, honest estimates, and clean code. It felt like hiring from our own team, without the recruiting headache.",
        name: "Tomas Becker",
        role: "CEO, marketplace platform",
      },
    ],
  },
  whyChooseUs: {
    badge: "Why RankOrbit",
    title: "What sets our dedicated full-stack developers apart",
    description: "We combine technical depth with delivery discipline.",
    items: [
      {
        title: "Verified breadth",
        description:
          "Candidates complete practical assessments across data, backend, and frontend work, not a single-language quiz.",
      },
      {
        title: "Senior oversight",
        description:
          "A technical lead reviews architecture and code quality on every engagement, protecting you from single-person blind spots.",
      },
      {
        title: "Honest guidance",
        description:
          "If a specialist would serve you better, we will tell you, even when it changes the team we propose.",
      },
      {
        title: "Transparent communication",
        description:
          "Weekly updates, shared boards, and direct access to engineers mean you always know progress, risks, and next steps.",
      },
    ],
  },
  faqs: {
    badge: "FAQs",
    title: "Hiring Dedicated Full Stack Developers: Common Questions",
    items: [
      {
        id: "fullstack-hire-vs-specialist",
        question: "Should I hire a full stack developer or specialists?",
        answer:
          "Early products and small teams usually do better with full stack engineers, because ownership is clearer and coordination is lighter. As traffic, complexity, or compliance grow, adding frontend or platform specialists makes sense. We help you plan that shift rather than forcing a single model from day one.",
        defaultOpen: true,
      },
      {
        id: "fullstack-hire-stacks",
        question: "Which technology stacks can your engineers work with?",
        answer:
          "Most work centers on React or Next.js with Node.js, and on React with Python frameworks such as Django or FastAPI. Our engineers also work with PostgreSQL, MongoDB, Redis, and the major cloud providers. If your stack is different, share it on the first call, and we will match engineers who already know it.",
      },
      {
        id: "fullstack-hire-timeline",
        question: "How fast can I hire remote full stack developers?",
        answer:
          "Most clients meet candidates within a week and start within two. Engineers who are between projects can sometimes begin almost immediately when a requirement is urgent. Sharing your stack, timeline, and goals on the first call helps us shortlist faster.",
      },
      {
        id: "fullstack-hire-security",
        question: "How do you handle security and confidentiality?",
        answer:
          "Engineers sign confidentiality and IP assignment agreements before they see your code. Access follows least-privilege rules, with credentials held in your own systems and removed when the engagement ends. For regulated products, such as healthcare, we work to your compliance requirements.",
      },
      {
        id: "fullstack-hire-timezone",
        question:
          "Will an offshore full-stack development team overlap with my working hours?",
        answer:
          "Yes. We agree on overlap hours before the engagement starts, so standups, reviews, and urgent fixes happen in a shared window. Engineers use your chat, boards, and repositories. Outside that window, work continues asynchronously, so progress is waiting when your day begins.",
      },
      {
        id: "fullstack-hire-exit",
        question: "Can I end the engagement or hand work over?",
        answer:
          "Yes. Monthly engagements run on a one-month notice period, so you can scale down or stop with that notice. Everything is documented and committed to your repositories, and we support a structured handover to your in-house team or another vendor, so you are never locked in.",
      },
    ],
  },
  relatedServices: {
    badge: "Related Services",
    title: "More ways we can help",
    items: relatedServicesFor([
      "dedicated-development-team",
      "node-js-development",
      "hire-react-developers",
    ]),
  },
  relatedBlogs: {
    badge: "Resources",
    title: "Read before you hire",
    description: "Short guides to help you plan your engineering capacity.",
    items: [
      blogLink(
        "Full stack versus specialist teams for startups: a decision framework",
        "/dedicated-development-team",
        "Guide",
      ),
      blogLink(
        "What to ask when you hire a full stack developer",
        "/node-js-development",
        "Hiring",
      ),
      blogLink(
        "Planning your first sprint with a new remote engineer",
        "/contact",
        "Process",
      ),
    ],
  },
  contactCta: {
    badge: "Get Started",
    title: "Need an engineer who can own the whole feature?",
    description:
      "Describe your product and we will recommend the right full stack team within a few days.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
};
