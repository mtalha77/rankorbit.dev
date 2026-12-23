import type { ServiceSubPageContent } from "../types";
import { blogLink } from "./shared";

export const healthcareSoftwareDevelopmentContent: ServiceSubPageContent = {
  slug: "healthcare-software-development",
  meta: {
    title: "Healthcare Software Development Company | Rank Orbit Dev",
    description:
      "Telehealth, patient portals and clinic software for US healthcare startups and practices, built for HIPAA requirements from the first sprint.",
  },
  hero: {
    badge: "Healthcare Software Development",
    title: "Healthcare Software Development for Telehealth and Clinics",
    subtitle:
      "Rank Orbit Dev builds telehealth platforms, patient portals and clinic software for US healthcare startups and practices. We design for HIPAA requirements from the first sprint, with role-based access, audit logs and encryption, and we sign a BAA when your project needs one. You own the code.",
    primaryCta: { label: "Scope your healthcare product", href: "/scope" },
    secondaryCta: { label: "See the Teledental project", href: "/projects/teledental" },
  },
  quickAnswer: {
    badge: "Quick Answer",
    title: "4 Questions Healthcare Founders Ask First",
    description: "Short answers before you book a call.",
    question: "Is Rank Orbit Dev HIPAA certified?",
    answer:
      "No company can be. The US Department of Health and Human Services does not certify any person or product as HIPAA compliant. We build products for HIPAA requirements, hold ISO 27001 certification for information security, and sign a Business Associate Agreement when a project requires it.",
    items: [
      {
        question: "Is Rank Orbit Dev HIPAA certified?",
        answer:
          "No company can be. The US Department of Health and Human Services does not certify any person or product as HIPAA compliant. We build products for HIPAA requirements, hold ISO 27001 certification for information security, and sign a Business Associate Agreement when a project requires it.",
      },
      {
        question: "Will you sign a BAA?",
        answer:
          "Yes. When our team will access, store or transmit protected health information for you, we sign a Business Associate Agreement before that work starts.",
      },
      {
        question: "Can you connect to our EHR?",
        answer:
          "Yes. We have connected client products to EHR systems. Each integration is scoped around what your EHR vendor exposes, usually FHIR or HL7 interfaces, so you get a written plan before build.",
      },
      {
        question: "How long does scoping take?",
        answer:
          "One to two weeks. We map users, the core patient and provider flows, the systems to connect and the compliance needs, then give you a written scope and estimate.",
      },
    ],
  },
  about: {
    badge: "About This Service",
    title: "Healthcare products built so a compliance review can follow them",
    paragraphs: [
      "HIPAA has no official certification, so what matters is how a product is built and run. On healthcare projects we map where patient data goes before writing code: every screen, database, log and third-party service that sees it.",
      "Our team works on live healthcare products that handle patient data every day, under documented data privacy and security procedures. Our parent company, Rank Orbit LLC, holds ISO 27001 certification for information security. The legal side stays yours: your privacy officer or healthcare lawyer decides on policies, risk assessments and patient notices, and we build the product so those decisions can be carried out.",
    ],
    points: [
      "Patient data mapped before the first feature is built",
      "Roles for patients, providers and staff from day one",
      "Audit logs and encryption in transit and at rest",
      "A Business Associate Agreement when your project needs one",
    ],
  },
  whyChooseService: {
    badge: "How We Handle HIPAA",
    title: "How HIPAA requirements shape the build",
    description:
      "Compliance is cheaper to design in than to retrofit. These steps are part of every healthcare project.",
    items: [
      {
        title: "Map where patient data goes",
        description:
          "Before any code, we list every screen, database, log and outside service that will see protected health information.",
      },
      {
        title: "Vendors that sign a BAA",
        description:
          "Hosting, database, video, email and SMS services that store or transmit patient data are chosen from providers that sign a Business Associate Agreement.",
      },
      {
        title: "Access control from the start",
        description:
          "Patients, providers and staff each get a role, and each person sees only what that role needs.",
      },
      {
        title: "Audit logs and encryption",
        description:
          "The product records who viewed or changed patient records, and data is encrypted in transit and at rest.",
      },
    ],
  },
  features: {
    badge: "What We Build",
    title: "What we build for healthcare teams",
    description:
      "Each engagement is shaped around your product. These are the builds we are asked for most.",
    items: [
      {
        title: "Telehealth platforms",
        description:
          "Video visits, booking, intake forms, e-prescribing handoffs and payments in one patient flow.",
      },
      {
        title: "Patient portals and apps",
        description:
          "Web and mobile apps where patients book, message their care team, see results and pay.",
      },
      {
        title: "Clinic and practice operations",
        description:
          "Scheduling, insurance eligibility checks, referrals and reporting for multi-location practices.",
      },
      {
        title: "Healthcare SaaS",
        description:
          "Multi-tenant products sold to clinics, with separate data per customer and admin controls per organization.",
      },
      {
        title: "AI features with guardrails",
        description:
          "Intake summaries, documentation help and compliance checks, with patient data kept out of tools that will not sign a BAA.",
      },
      {
        title: "Rescue of a stuck healthcare app",
        description:
          "If an app built quickly or with AI coding tools now blocks launch or a compliance review, our Vibe Code Rescue audit shows whether to fix it or rebuild it.",
      },
    ],
  },
  technologies: {
    badge: "Technology",
    title: "The stack behind our healthcare builds",
    description: "Chosen per project, set up in accounts you own.",
    groups: [
      {
        title: "Web and mobile",
        items: ["React", "Next.js", "React Native", "TypeScript"],
      },
      {
        title: "Backend",
        items: ["Node.js", "Python", "REST APIs", "Multi-tenant data"],
      },
      {
        title: "Healthcare integrations",
        items: ["EHR (FHIR, HL7)", "Video visits", "Insurance eligibility", "Payments"],
      },
      {
        title: "Security",
        items: ["Role-based access", "Audit logs", "Encryption", "ISO 27001 (parent company)"],
      },
    ],
  },
  process: {
    badge: "Our Process",
    title: "How a healthcare project runs",
    description: "From first call to a launched product with the same team.",
    steps: [
      {
        number: "01",
        title: "Scope (1 to 2 weeks)",
        description:
          "Users, the core flows, which systems to connect and the compliance needs. You get a written scope and estimate.",
      },
      {
        number: "02",
        title: "Design",
        description:
          "The patient and provider flows are clickable before build, so clinicians can review them early.",
      },
      {
        number: "03",
        title: "Build in short sprints",
        description:
          "Working software every week or two on a staging site, with demos.",
      },
      {
        number: "04",
        title: "Testing",
        description:
          "Functional testing, access-control checks and a security review before launch.",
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
    title: "Healthcare teams we work with",
    description: "Different care models, the same engineering standards.",
    items: [
      {
        title: "Telehealth startups",
        description:
          "Founders launching virtual care who need the patient flow, provider tools and payments in one product.",
      },
      {
        title: "Dental and specialty clinics",
        description:
          "Practices adding virtual consults, online booking and patient dashboards.",
      },
      {
        title: "Wellness and subscription care",
        description:
          "Membership and subscription brands that combine checkout, intake and ongoing care.",
      },
      {
        title: "Multi-location practices",
        description:
          "Groups that need scheduling, eligibility checks and reporting across organizations and locations.",
      },
      {
        title: "Healthcare SaaS companies",
        description:
          "Vendors selling software to clinics, with tenant separation and admin controls.",
      },
      {
        title: "Medical device and regulatory teams",
        description:
          "AI tools that help teams manage regulatory documentation and compliance work.",
      },
    ],
  },
  engagement: {
    badge: "Engagement Models",
    title: "Ways to work with us",
    description: "Pick the structure that matches your stage.",
    items: [
      {
        title: "MVP build",
        description:
          "A first version of your healthcare product, scoped tightly around one patient and one provider flow.",
      },
      {
        title: "Full product build",
        description:
          "Concept to launch with a complete team and a shared roadmap.",
      },
      {
        title: "Dedicated team",
        description:
          "A full-stack team that works alongside your CEO, CTO and in-house staff on a live platform.",
      },
      {
        title: "Audit and rescue",
        description:
          "A review of an existing healthcare app, starting with where patient data is exposed, with a fix-or-rebuild recommendation.",
      },
    ],
  },
  pricing: {
    badge: "Pricing",
    title: "Pricing for healthcare software",
    description:
      "Cost depends on the flows, platforms and integrations. A scoping call turns your requirements into a written estimate.",
    models: [
      {
        title: "Fixed project (Most common)",
        detail: "Milestone-based pricing",
        note: "Suited to an MVP or a defined release, with payments tied to delivered work.",
      },
      {
        title: "Dedicated team",
        detail: "Monthly fee for the agreed team",
        note: "For live platforms that need continuous engineering and fast response.",
      },
      {
        title: "Audit",
        detail: "One-off fixed fee",
        note: "A written review of an existing app with a prioritized plan.",
      },
    ],
  },
  caseStudies: {
    badge: "Case Studies",
    title: "Healthcare products we have shipped",
    description: "Four of the healthcare platforms our team has built or runs today.",
    items: [
      {
        slug: "teledental",
        title: "Teledental",
        summary:
          "A virtual dental clinic built from scratch in React: patient and dentist onboarding, dashboards, on-demand video visits and payments.",
        outcome: "",
      },
      {
        slug: "brello-health",
        title: "Brello Health",
        summary:
          "A dedicated full-stack team working with Brello's CEO and CTO across backend, frontend, payments and marketing pages on a live telehealth platform.",
        outcome: "",
      },
      {
        slug: "caro-health",
        title: "Caro Health",
        summary:
          "One web platform for a nationwide healthcare membership: instant sign-up, care access by plan, virtual visits, referrals and an analytics dashboard.",
        outcome: "",
      },
      {
        slug: "araya",
        title: "Araya",
        summary:
          "A multi-tenant healthcare operations MVP built from scratch: organizations and locations, insurance verification, checkout and post-discharge follow-up texts.",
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
    title: "Why healthcare teams choose us",
    description: "Experience with live patient-facing products, and a process you can see.",
    items: [
      {
        title: "Live healthcare experience",
        description:
          "Our engineers work on production telehealth and clinic platforms, not just prototypes.",
      },
      {
        title: "ISO 27001 certified parent company",
        description:
          "Our parent company, Rank Orbit LLC, holds ISO 27001 certification for information security, and we work under documented data privacy and security procedures.",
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
    title: "Healthcare software development frequently asked questions",
    items: [
      {
        id: "healthcare-hipaa-certified",
        question: "Is Rank Orbit Dev HIPAA certified?",
        answer:
          "No company can be. The US Department of Health and Human Services does not certify any person or product as HIPAA compliant, and it does not recognize private certifications either. We build products for HIPAA requirements, hold ISO 27001 certification for information security, and sign a Business Associate Agreement when a project requires it.",
        defaultOpen: true,
      },
      {
        id: "healthcare-baa",
        question: "Will you sign a BAA?",
        answer:
          "Yes. When our team will access, store or transmit protected health information for you, we sign a Business Associate Agreement before that work starts.",
      },
      {
        id: "healthcare-vendors",
        question: "Which video, hosting and database services do you use for healthcare?",
        answer:
          "Services that sign a BAA and fit your budget and scale. We set them up in your accounts so you own them, and we list every vendor that touches patient data in the scope document.",
      },
      {
        id: "healthcare-ehr",
        question: "Can you connect to our EHR?",
        answer:
          "Yes. We have connected client products to EHR systems. Each integration is scoped around what your EHR vendor exposes, usually FHIR or HL7 interfaces, and the plan is written down before build starts.",
      },
      {
        id: "healthcare-cost",
        question: "How much does a telehealth MVP cost?",
        answer:
          "It depends on the flows, platforms and integrations. A scoping call turns your requirements into a written estimate, usually within one to two weeks.",
      },
      {
        id: "healthcare-not-covered-entity",
        question: "Does HIPAA apply if we are not a clinic or insurer?",
        answer:
          "Not always. If your app collects health data but you are not a covered entity or business associate, the FTC's Health Breach Notification Rule may apply instead. Our guide, HIPAA for Telehealth App Founders, explains which rules apply before you build.",
      },
      {
        id: "healthcare-ownership",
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
        label: "Telehealth App Development",
        href: "/industries/telehealth-app-development",
        description: "Video visits, online clinics and subscription care apps.",
      },
      {
        label: "Vibe Code Rescue",
        href: "/vibe-code-rescue",
        description: "Fix or rebuild an app that was built quickly or with AI tools.",
      },
      {
        label: "Dedicated Development Team",
        href: "/dedicated-development-team",
        description: "A full-stack team for a live healthcare platform.",
      },
    ],
  },
  relatedBlogs: {
    badge: "Resources",
    title: "Helpful guides",
    description: "Reading to help you plan a healthcare product.",
    items: [
      blogLink(
        "HIPAA for Telehealth App Founders",
        "/blog/hipaa-for-telehealth-app-founders",
        "Guide",
      ),
      blogLink(
        "Case study: Snatched, a compliance-first telehealth platform",
        "/projects/snatched",
        "Case study",
      ),
      blogLink("Scope your healthcare product", "/scope", "Planning"),
    ],
  },
  contactCta: {
    badge: "Get Started",
    title: "Ready to build your healthcare product?",
    description:
      "Tell us about your product and timeline. You get a written scope and estimate in one to two weeks.",
    primaryCta: { label: "Scope your healthcare product", href: "/scope" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
};
