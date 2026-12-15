import type { ServiceSubPageContent } from "../types";
import { blogLink } from "./shared";

export const nodeJsDevelopmentContent: ServiceSubPageContent = {
  slug: "node-js-development",
  meta: {
    title: "Node JS Development Services | RankOrbit",
    description:
      "Our senior backend engineers build secure, observable Node.js services that grow with your traffic, connect cleanly to other systems, and stay easy to change as your product evolves.",
  },
  hero: {
    badge: "Dedicated Development Team",
    title: "Node JS Development Services for APIs and Real-Time Backends",
    subtitle:
      "Our senior backend engineers build secure, observable Node.js services that grow with your traffic, connect cleanly to other systems, and stay easy to change as your product evolves.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "See Our Work", href: "/projects" },
  },
  quickAnswer: {
    badge: "Quick Answer",
    title: "4 Questions to Ask Before Starting a Node.js Project",
    description:
      "Work out what to build first, which systems need to connect, and where the project depends on outside providers.",
    question: "What should we bring to the first scoping call?",
    answer:
      "Bring one workflow you want to build or improve, such as processing a payment or dispatching a driver. If you have them, share sample requests, expected traffic, and any deadlines tied to the launch.",
    items: [
      {
        question: "What should we bring to the first scoping call?",
        answer:
          "Bring one workflow you want to build or improve, such as processing a payment or dispatching a driver. If you have them, share sample requests, expected traffic, and any deadlines tied to the launch.",
      },
      {
        question: "Can our frontend team start before the API is ready?",
        answer:
          "Your frontend team can build against a mock API once we agree on request formats, expected responses, and error cases. That gives both teams a shared contract and makes it easier to test the integration when the endpoints are ready.",
      },
      {
        question: "Do we need microservices from the start?",
        answer:
          "A single application with clear module boundaries is often enough for a first release. Separate services make sense when parts of the backend need to deploy independently, handle different traffic loads, or have distinct owners.",
      },
      {
        question: "What if a third-party provider is slow to approve access?",
        answer:
          "We identify which workflows depend on provider credentials, sandbox access, or approval. Where sample responses are available, we can build and test parts of the integration while access is pending, then verify the full workflow once it’s granted.",
      },
    ],
  },
  about: {
    badge: "About This Service",
    title: "Backend engineering with an operations mindset",
    paragraphs: [
      "A backend gets judged the day something breaks. That is why we plan for timeouts, retries, rate limits, and graceful degradation from the first release, not after an outage.",
      "Clear layers, observability, and security come built in. You get a structure your team can run today and extend tomorrow, with evidence on hand when auditors ask.",
    ],
    points: [
      "Layered, testable architecture sized to your team",
      "Resilience patterns designed in from the first release",
      "Logging, tracing, and alerting as standard",
      "Dependency and failure scenarios documented before applying.",
    ],
  },
  whyChooseService: {
    badge: "Why Node.js",
    title: "Why build your backend with Node.js",
    description:
      "Node.js remains a strong choice for APIs and real-time backends when the team designs for production.",
    items: [
      {
        title: "Shared language",
        description:
          "TypeScript on both server and client lets engineers move between layers, share types and validation, and review each other's code with confidence.",
      },
      {
        title: "Strong concurrency",
        description:
          "The event loop serves thousands of simultaneous connections on modest resources, which keeps infrastructure costs in check.",
      },
      {
        title: "Fast iteration",
        description:
          "Lightweight tooling and a huge package ecosystem shorten the path from idea to working endpoint, and structure stays intact.",
      },
      {
        title: "Real-time ready",
        description:
          "WebSockets, server-sent events, and streaming are first-class features, so live functionality is easier to build and scale.",
      },
    ],
  },
  features: {
    badge: "What You Get",
    title: "Backend capabilities we deliver",
    description:
      "Every engagement is shaped around your product, but these capabilities are available from day one.",
    items: [
      {
        title: "Node JS API development",
        description:
          "Versioned, documented REST and GraphQL APIs with validation, pagination, and consistent error responses.",
      },
      {
        title: "Real-time services",
        description:
          "Chat, live dashboards, presence, and notifications built on WebSockets and scalable pub/sub.",
      },
      {
        title: "Node JS microservices development",
        description:
          "Event-driven services with message brokers, retries, and dead-letter handling for workflows you can rely on.",
      },
      {
        title: "Third-party integrations",
        description:
          "Payments, ERPs, CRMs, and messaging providers connected through stable, monitored adapters.",
      },
      {
        title: "Serverless functions",
        description:
          "Event-triggered workloads on AWS Lambda or similar platforms for spiky or scheduled jobs.",
      },
      {
        title: "Authentication services",
        description:
          "OAuth, single sign-on, token management, and role-based access, built securely and tested thoroughly.",
      },
    ],
  },
  technologies: {
    badge: "Technology Stack",
    title: "Node.js tools and platforms",
    description: "A mature set of technologies for dependable backends.",
    groups: [
      {
        title: "Runtime and frameworks",
        items: ["Node.js", "TypeScript", "NestJS", "Express", "Fastify"],
      },
      {
        title: "Data and messaging",
        items: ["PostgreSQL", "MongoDB", "Redis", "RabbitMQ", "Kafka"],
      },
      {
        title: "Interfaces",
        items: ["REST", "GraphQL", "gRPC", "Socket.IO", "OpenAPI"],
      },
      {
        title: "Cloud and operations",
        items: ["AWS", "Docker", "Kubernetes", "Terraform", "OpenTelemetry"],
      },
    ],
  },
  process: {
    badge: "Our Process",
    title: "How we deliver backend projects",
    description:
      "A short, structured path from first conversation to production-ready services.",
    steps: [
      {
        number: "01",
        title: "Domain and API design",
        description:
          "We model your domain, agree on API contracts in OpenAPI, and surface integrations and failure scenarios before any code is written.",
      },
      {
        number: "02",
        title: "Foundation setup",
        description:
          "Repository, pipelines, environments, logging, and secrets management are ready before feature work begins.",
      },
      {
        number: "03",
        title: "Iterative build",
        description:
          "Endpoints ship in slices with automated tests, and frontend teams can build against mock servers early.",
      },
      {
        number: "04",
        title: "Load and security testing",
        description:
          "Realistic traffic simulations and security scans confirm capacity and find weak spots before launch.",
      },
      {
        number: "05",
        title: "Release and operate",
        description:
          "Staged rollouts, dashboards, alerts, and runbooks make for a calm launch and confident day-to-day operation.",
      },
    ],
  },
  industries: {
    badge: "Industries",
    title: "Sectors using our Node.js backends",
    description:
      "Wherever speed and integration matter, Node.js delivers.",
    items: [
      {
        title: "Fintech and payments",
        description:
          "Transaction APIs, ledgers, webhooks, and reconciliation jobs built for accuracy and audit.",
      },
      {
        title: "On-demand services",
        description:
          "Matching, tracking, and notification systems that absorb sudden bursts of live activity.",
      },
      {
        title: "Gaming and entertainment",
        description:
          "Leaderboards, lobbies, and streaming metadata served to large audiences with low latency.",
      },
      {
        title: "IoT and telemetry",
        description:
          "Ingestion pipelines that collect, validate, and store large volumes of device events reliably.",
      },
      {
        title: "SaaS platforms",
        description:
          "Multi-tenant APIs with billing, permissions, and public integrations for customers and partners.",
      },
      {
        title: "Healthcare systems",
        description:
          "Secure APIs for appointments, records exchange, and care workflows, with audit trails built in.",
      },
    ],
  },
  engagement: {
    badge: "Engagement Models",
    title: "How to work with our backend engineers",
    description: "Options for different team structures and project stages.",
    items: [
      {
        title: "Backend squad",
        description:
          "Two to four engineers and a lead who own services, deployments, and on-call readiness.",
      },
      {
        title: "Hire Node JS developers",
        description:
          "A senior Node.js engineer joins your team to strengthen architecture and add delivery capacity.",
      },
      {
        title: "Architecture review",
        description:
          "A focused assessment of your backend, with recommendations on scaling, reliability, and security.",
      },
      {
        title: "Staff augmentation",
        description:
          "Add Node.js capacity for a set period, then adjust headcount as services and priorities change.",
      },
    ],
  },
  pricing: {
    badge: "Pricing",
    title: "Commercial models for backend work",
    description:
      "Our estimates are written and based on scope, seniority, and operational expectations.",
    models: [
      {
        title: "Dedicated squad",
        detail: "Monthly fee for the engineers assigned",
        note: "Suited to ongoing product development, with optional on-call and maintenance coverage.",
      },
      {
        title: "Project delivery (Most common)",
        detail: "Fixed price per phase",
        note: "A good match for defined systems, such as an API platform or integration layer.",
      },
      {
        title: "Review and advisory",
        detail: "Fixed-fee assessment",
        note: "A short engagement that produces findings, priorities, and a practical improvement plan.",
      },
    ],
  },
  caseStudies: {
    badge: "Case Studies",
    title: "Node.js systems in production",
    description: "Three examples of backends we designed and delivered.",
    items: [
      {
        title: "Ride dispatch platform",
        summary:
          "A mobility startup needed a dispatch backend to match drivers and riders in real time across several cities. Our team built event-driven Node.js services with Redis geospatial queries and WebSocket updates, then load tested at ten times the expected volume before launch.",
        outcome: "",
      },
      {
        title: "Payments integration layer",
        summary:
          "A commerce company ran five payment providers through fragile custom code. RankOrbit introduced one payments API with idempotent requests, webhook verification, retry queues, and a reconciliation dashboard for the finance team.",
        outcome: "",
      },
      {
        title: "SaaS notification service",
        summary:
          "A B2B platform needed dependable email, SMS, and in-app alerts that did not hold up product teams. RankOrbit built a Node.js notification service with templates, retry queues, and delivery analytics shared across products.",
        outcome: "",
      },
    ],
  },
  testimonials: {
    badge: "Testimonials",
    title: "What clients say about our Node.js work",
    description: "Feedback from product and engineering leaders we have worked with.",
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
    title: "Why choose RankOrbit as your Node JS development company",
    description: "Experience, accountability, and flexibility in one partnership.",
    items: [
      {
        title: "Production experience",
        description:
          "Our engineers have run real systems under load, so their designs come from lessons learned, not just documentation.",
      },
      {
        title: "Simplicity first",
        description:
          "We recommend the simplest architecture that meets your goals, which keeps costs and complexity low.",
      },
      {
        title: "Shared accountability",
        description:
          "We stay involved after launch through monitoring, incident support, and ongoing improvement of the platform.",
      },
      {
        title: "Open communication",
        description:
          "Weekly updates, shared boards, and direct access to engineers keep you informed on progress, risks, and next steps.",
      },
    ],
  },
  faqs: {
    badge: "FAQs",
    title: "Node.js development questions",
    items: [
      {
        id: "nodejs-scale",
        question: "Can Node.js handle enterprise-scale traffic?",
        answer:
          "Yes. Many large companies run Node.js in production for high-volume APIs. Scale comes from architecture: stateless services, horizontal scaling, caching, queues, and efficient database access. We design and load test each of these instead of trusting the runtime alone.",
        defaultOpen: true,
      },
      {
        id: "nodejs-framework",
        question: "Which framework do you recommend?",
        answer:
          "NestJS fits larger teams that want structure, dependency injection, and clear conventions. Fastify is a strong pick for performance-sensitive services, and Express still works well for simpler needs. We decide based on your team's experience, the complexity involved, and how long the system has to last.",
      },
      {
        id: "nodejs-databases",
        question: "What databases do you work with?",
        answer:
          "PostgreSQL is our default for relational data, MongoDB handles flexible documents, and Redis covers caching and queues. We also work with managed cloud databases and search engines. Your data model and consistency needs drive the choice.",
      },
      {
        id: "nodejs-migrate",
        question: "Can you migrate our existing backend to Node.js?",
        answer:
          "Yes. We review your current system, then move it in stages instead of rewriting everything at once. Services are replaced one by one behind stable APIs, so users see no disruption. Each step is tested before the next begins.",
      },
      {
        id: "nodejs-security",
        question: "How do you keep Node.js services secure?",
        answer:
          "Security reviews and dependency scanning run on every build. We validate input, manage secrets properly, and apply role-based access to each endpoint. Before launch, security scans and load tests check for weaknesses, and logging and alerting help us spot problems early.",
      },
      {
        id: "nodejs-support",
        question: "Do you provide monitoring and on-call support?",
        answer:
          "Yes. Dashboards, alerts, and runbooks go live with the first release. With a dedicated squad, we can add on-call and maintenance coverage, so incidents are handled quickly and your team knows what happened and what comes next.",
      },
    ],
  },
  relatedServices: {
    badge: "Related Services",
    title: "Services that complement Node.js",
    items: [
      {
        label: "Dedicated Development Team",
        href: "/dedicated-development-team",
        description: "Cross-functional pods built around your roadmap.",
      },
      {
        label: "Python Development",
        href: "/python-development",
        description:
          "Python backends, data pipelines, and AI-ready services at scale.",
      },
      {
        label: "Hire Full Stack Developers",
        href: "/hire-full-stack-developers",
        description:
          "End-to-end engineers who own features from database to browser.",
      },
    ],
  },
  relatedBlogs: {
    badge: "Resources",
    title: "Backend reading list",
    description: "Guides to help you plan reliable server-side systems.",
    items: [
      blogLink(
        "Modular monolith or microservices: choosing for your team",
        "/dedicated-development-team",
        "Guide",
      ),
      blogLink(
        "Hiring Node.js engineers who think about production",
        "/hire-full-stack-developers",
        "Hiring",
      ),
      blogLink(
        "A launch checklist for new backend services",
        "/contact",
        "Process",
      ),
    ],
  },
  contactCta: {
    badge: "Get Started",
    title: "Ready to build your backend with Node.js?",
    description:
      "Tell us about your product and timeline. We will propose a team shape and share a realistic plan within days.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
};
