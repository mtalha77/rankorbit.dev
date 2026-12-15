import type { ServiceSubPageContent } from "../types";
import { blogLink } from "./shared";

export const pythonDevelopmentContent: ServiceSubPageContent = {
  slug: "python-development",
  meta: {
    title: "Python Development Services | RankOrbit",
    description:
      "Our dedicated Python development services team turns Python into products you can depend on: sturdy web backends, automated data pipelines, and services that put machine learning to work in production.",
  },
  hero: {
    badge: "Dedicated Development Team",
    title:
      "Python Development Services for Backends, Data, and AI-Ready Systems",
    subtitle:
      "Our dedicated Python development services team turns Python into products you can depend on: sturdy web backends, automated data pipelines, and services that put machine learning to work in production.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "See Our Work", href: "/projects" },
  },
  quickAnswer: {
    badge: "Quick Answer",
    title: "4 Questions to Ask Before Starting a Python Project",
    description:
      "Decide what to build first, what data you can use, and where your team needs to stay involved.",
    question: "What should we bring to the first scoping call?",
    answer:
      "Bring one workflow you want to improve and an example of how it works today. An anonymized input, a sample output, and a list of common exceptions help us see what the software needs to handle.",
    items: [
      {
        question: "What should we bring to the first scoping call?",
        answer:
          "Bring one workflow you want to improve and an example of how it works today. An anonymized input, a sample output, and a list of common exceptions help us see what the software needs to handle.",
      },
      {
        question:
          "Can we automate part of a workflow and keep manual approvals?",
        answer:
          "Start with the repetitive steps, such as extracting fields from invoices or matching records. Keep approvals and unusual cases with your staff, so they can review what the system found before a payment or record is changed.",
      },
      {
        question:
          "What if our data is spread across spreadsheets and business systems?",
        answer:
          "Choose which source should be authoritative for each field before joining the data. For example, inventory counts might come from your ERP while product descriptions live in a spreadsheet. We check how records match and flag disagreements your team needs to resolve.",
      },
      {
        question:
          "How do we decide whether a proof of concept is worth expanding?",
        answer:
          "Agree on what the test needs to prove before it begins. For document processing, that could mean measuring extraction accuracy and how often staff still need to intervene. The results help you decide whether to expand the workflow or refine it first.",
      },
    ],
  },
  about: {
    badge: "About This Service",
    title: "Python engineering that bridges software and data",
    paragraphs: [
      "Readable Python is not automatically production-ready. We add type hints, packaging, tests, and dependency discipline, so scripts become systems that hold up through growth and staff changes.",
      "One team covers APIs, data pipelines, and ML serving. Everything is containerized, versioned, and documented, so your engineers can work alongside us.",
    ],
    points: [
      "Typed, tested, packaged Python instead of loose scripts",
      "Django, FastAPI, and Flask matched to your use case",
      "Reliable data pipelines with quality checks and orchestration",
      "Machine learning models served, monitored, and maintained",
    ],
  },
  whyChooseService: {
    badge: "Why Python",
    title: "The case for building with Python",
    description:
      "Python remains a strong choice for backends, data, and AI-ready systems when the team builds for production.",
    items: [
      {
        title: "Rapid development",
        description:
          "Clean syntax and a huge library collection let engineers ship working features fast, which gets new ideas to market sooner.",
      },
      {
        title: "AI and data leadership",
        description:
          "The leading analytics and machine learning libraries are Python-first, so your models and your backend can share a language and tooling.",
      },
      {
        title: "Maintainable codebases",
        description:
          "Clear conventions and readable syntax help new engineers understand existing systems and change them safely.",
      },
      {
        title: "Mature web frameworks",
        description:
          "Django and FastAPI come with proven security features, tooling, and documentation that lower risk on important projects.",
      },
    ],
  },
  features: {
    badge: "What You Get",
    title: "Python solutions we deliver",
    description:
      "Every engagement is shaped around your product, but these capabilities are available from day one.",
    items: [
      {
        title: "Python web app development",
        description:
          "Django-based platforms and portals with authentication, permissions, admin tools, and clean data models.",
      },
      {
        title: "High-performance APIs",
        description:
          "FastAPI services with typed schemas, asynchronous processing, and interactive documentation.",
      },
      {
        title: "Data pipelines",
        description:
          "Scheduled and event-driven workflows that collect, transform, and validate data for analytics.",
      },
      {
        title: "Machine learning services",
        description:
          "Model serving, feature pipelines, and monitoring that take ML from notebook to production.",
      },
      {
        title: "Python automation services",
        description:
          "Scripts and services that handle document parsing, reporting, reconciliation, and routine back-office work.",
      },
      {
        title: "Web scraping and ingestion",
        description:
          "Respectful, resilient collectors that turn outside data into structured, usable formats.",
      },
    ],
  },
  technologies: {
    badge: "Technology Stack",
    title: "Python ecosystem expertise",
    description:
      "Libraries and platforms our team uses to build dependable systems.",
    groups: [
      {
        title: "Web and API",
        items: [
          "Django",
          "FastAPI",
          "Flask",
          "Django REST Framework",
          "Pydantic",
        ],
      },
      {
        title: "Data and ML",
        items: ["Pandas", "NumPy", "scikit-learn", "PyTorch", "LangChain"],
      },
      {
        title: "Orchestration and queues",
        items: ["Airflow", "Prefect", "Celery", "Redis", "Kafka"],
      },
      {
        title: "Storage and cloud",
        items: ["PostgreSQL", "Snowflake", "BigQuery", "AWS", "Docker"],
      },
    ],
  },
  process: {
    badge: "Our Process",
    title: "How Python projects are delivered",
    description:
      "A short, structured path from first conversation to production systems.",
    steps: [
      {
        number: "01",
        title: "Assess and define",
        description:
          "We review your data sources, business questions, and existing code to set scope, flag risks, and agree on measurable success criteria.",
      },
      {
        number: "02",
        title: "Design the foundation",
        description:
          "Schemas, service boundaries, environments, and the testing approach are settled before implementation starts.",
      },
      {
        number: "03",
        title: "Build in increments",
        description:
          "Working slices, from a single endpoint to a pipeline stage, arrive often and are checked with automated tests.",
      },
      {
        number: "04",
        title: "Validate and secure",
        description:
          "Data quality checks, model evaluation, performance tests, and a security review confirm the system is ready.",
      },
      {
        number: "05",
        title: "Deploy and monitor",
        description:
          "Containerized releases, dashboards, and alerts keep systems healthy, with regular reviews of accuracy and cost.",
      },
    ],
  },
  industries: {
    badge: "Industries",
    title: "Industries we serve with Python",
    description:
      "Data-rich sectors gain the most from a team fluent in both engineering and analytics.",
    items: [
      {
        title: "Financial services",
        description:
          "Risk models, reporting automation, and transaction analysis with strong audit trails.",
      },
      {
        title: "Healthcare and life sciences",
        description:
          "Data integration, clinical analytics, and decision-support tools built with privacy and traceability in mind.",
      },
      {
        title: "Retail and supply chain",
        description:
          "Demand forecasting, inventory optimization, and pricing analytics tied to operational systems.",
      },
      {
        title: "Marketing and media",
        description:
          "Attribution pipelines, audience analytics, and content recommendation services.",
      },
      {
        title: "Manufacturing",
        description:
          "Quality monitoring, predictive maintenance, and production reporting built on sensor and ERP data.",
      },
      {
        title: "Education and research",
        description:
          "Learning analytics, research pipelines, and institutional tools that turn large datasets into clear insight.",
      },
    ],
  },
  engagement: {
    badge: "Engagement Models",
    title: "Ways to engage our Python engineers",
    description: "Choose the model that fits your team and the work ahead.",
    items: [
      {
        title: "Python product team",
        description:
          "Backend and data engineers work on your platform as one accountable squad.",
      },
      {
        title: "Data and ML pod",
        description:
          "Data engineers and ML engineers focused on pipelines, models, and production serving.",
      },
      {
        title: "Hire Python developers",
        description:
          "A senior Python developer joins your team to add capacity and raise engineering standards.",
      },
      {
        title: "Staff augmentation",
        description:
          "Add Python capacity for a set period, then scale up or down as project load changes.",
      },
    ],
  },
  pricing: {
    badge: "Pricing",
    title: "Pricing for Python development",
    description:
      "Our estimates are clear, written, and based on the systems and data involved.",
    models: [
      {
        title: "Dedicated team",
        detail: "Monthly fee per engineer",
        note: "A good fit for platforms and data products that need continuous development and support.",
      },
      {
        title: "Fixed-scope project (Most common)",
        detail: "Milestone-based price",
        note: "Right for defined deliverables such as an API, a migration, or a pipeline build.",
      },
      {
        title: "Proof of concept",
        detail: "Short fixed-fee engagement",
        note: "Test a data or AI idea quickly, and get findings plus a realistic plan for production.",
      },
    ],
  },
  caseStudies: {
    badge: "Case Studies",
    title: "Python work in production",
    description: "Three examples of what Python delivered for our clients.",
    items: [
      {
        title: "Demand forecasting platform",
        summary:
          "A retail chain planned stock for hundreds of stores in spreadsheets. Our team built a Python pipeline on Airflow that pulled together sales, weather, and promotion data, trained forecasting models, and served results through a FastAPI service and a planner dashboard.",
        outcome: "",
      },
      {
        title: "Document processing automation",
        summary:
          "A financial services firm keyed data by hand from thousands of loan documents. RankOrbit built a Django-based workflow with OCR, extraction models, human review queues, and audit logs, so staff only handle exceptions.",
        outcome: "",
      },
      {
        title: "Research analytics portal",
        summary:
          "A university research group needed a secure portal for experiment data, notebooks, and shared reports. RankOrbit built a Python stack with FastAPI services, access controls, and scheduled jobs for recurring analyses.",
        outcome: "",
      },
    ],
  },
  testimonials: {
    badge: "Testimonials",
    title: "What clients say about our Python work",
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
    title: "Why teams trust us as their Django development company",
    description: "Experience, accountability, and flexibility in one partnership.",
    items: [
      {
        title: "Software and data fluency",
        description:
          "Our engineers work comfortably in both worlds, which closes the usual gap between analysis and dependable production systems.",
      },
      {
        title: "Production discipline",
        description:
          "Testing, monitoring, security review, and documentation are part of every project from week one.",
      },
      {
        title: "Pragmatic AI advice",
        description:
          "We tell you when a simple rule or query will do, and when machine learning is worth the investment.",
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
    title: "Python development questions",
    items: [
      {
        id: "python-django-fastapi",
        question: "Should we use Django or FastAPI?",
        answer:
          "Pick Django when you want a full platform with admin tools, authentication, and a capable ORM. Pick FastAPI for lean, fast APIs with automatic documentation and strong typing. Some systems use both, and we advise based on your team and roadmap.",
        defaultOpen: true,
      },
      {
        id: "python-ai",
        question: "Can you help us add AI features to our product?",
        answer:
          "Yes. We build retrieval systems, classification and forecasting models, and integrations with language model providers. We begin with the business outcome and a measured baseline, then add guardrails, evaluation, and monitoring so features stay reliable after launch.",
      },
      {
        id: "python-performance",
        question: "Is Python fast enough for production workloads?",
        answer:
          "For most web and data workloads, yes. Speed usually comes down to architecture, database design, caching, and asynchronous processing, not the language itself. Where a hot path needs more, we use optimized libraries, background workers, or compiled extensions.",
      },
      {
        id: "python-legacy",
        question: "Can you upgrade or migrate our legacy Python code?",
        answer:
          "Yes. We start by reviewing your code, dependencies, and test coverage, then upgrade in small steps, such as moving from Python 2 to a current version or from an older Django release to a supported one. Each step is tested, so your product keeps running while the code improves.",
      },
      {
        id: "python-security",
        question: "How do you protect sensitive data?",
        answer:
          "We limit access by role, encrypt data in transit and at rest, and keep secrets out of code. Security reviews and dependency checks run before release, and audit logs record who touched what. For regulated data, we design around your compliance requirements from the start.",
      },
      {
        id: "python-team",
        question: "What does a typical Python team look like?",
        answer:
          "It depends on the work. A product team usually mixes backend engineers, a data engineer, and a lead who owns delivery. A data and ML pod adds ML engineers focused on models and serving. We size the team to your scope and adjust it as the project changes.",
      },
    ],
  },
  relatedServices: {
    badge: "Related Services",
    title: "Services that work alongside Python",
    items: [
      {
        label: "Dedicated Development Team",
        href: "/dedicated-development-team",
        description: "Cross-functional pods built around your roadmap.",
      },
      {
        label: "Node JS Development",
        href: "/node-js-development",
        description:
          "Reliable APIs, real-time services, and backends powered by Node.js.",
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
    title: "Reading for Python and data teams",
    description: "Guides to help you plan Python-based systems.",
    items: [
      blogLink(
        "Taking a machine learning prototype into production",
        "/dedicated-development-team",
        "Guide",
      ),
      blogLink(
        "How to hire Python engineers who write production code",
        "/hire-full-stack-developers",
        "Hiring",
      ),
    ],
  },
  contactCta: {
    badge: "Get Started",
    title: "Ready to build with Python?",
    description:
      "Tell us about your product and timeline. We will propose a team shape and share a realistic plan within days.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
};
