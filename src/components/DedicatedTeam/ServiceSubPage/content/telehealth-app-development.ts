import type { ServiceSubPageContent } from "../types";
import { blogLink } from "./shared";

/**
 * Telehealth app development. Distinct from the broader healthcare page: this one
 * covers virtual care products only (video visits, async online clinics, subscription
 * care). Every project fact comes from the published case studies.
 */
export const telehealthAppDevelopmentContent: ServiceSubPageContent = {
  slug: "telehealth-app-development",
  meta: {
    title: "Telehealth App Development Company | Rank Orbit Dev",
    description:
      "We build telehealth apps for US startups and clinics: video visits, online clinics and subscription care, built for HIPAA requirements. You own the code.",
  },
  hero: {
    badge: "Telehealth App Development",
    title: "Telehealth App Development Company for Virtual Care Brands",
    subtitle:
      "Rank Orbit Dev builds telehealth apps for US startups and clinics: live video visits, online clinics with provider review, and subscription care with checkout and refills. We work on live platforms such as Brello Health, Snatched, Teledental and Caro Health, build for HIPAA requirements from the first sprint, and sign a BAA when your project needs one.",
    primaryCta: { label: "Scope your telehealth app", href: "/scope" },
    secondaryCta: { label: "See the Teledental project", href: "/projects/teledental" },
  },
  quickAnswer: {
    badge: "Quick Answer",
    title: "4 Questions Telehealth Founders Ask First",
    description: "Short answers before you book a call.",
    question: "What does a telehealth app need on day one?",
    answer:
      "One patient flow and one provider flow that work end to end: sign-up and intake, a visit or a provider review, a prescription or care plan handoff, and payment. Everything else can wait for the second release.",
    items: [
      {
        question: "What does a telehealth app need on day one?",
        answer:
          "One patient flow and one provider flow that work end to end: sign-up and intake, a visit or a provider review, a prescription or care plan handoff, and payment. Everything else can wait for the second release.",
      },
      {
        question: "Live video or async review?",
        answer:
          "It depends on your care model. Live video suits urgent and consult-based care, as in our Teledental build. Async intake with provider review suits online clinics and subscription care, where the patient completes a questionnaire and a provider approves a plan.",
      },
      {
        question: "How long does a telehealth build take?",
        answer:
          "Scoping takes one to two weeks. Build time depends on the flows and integrations. Our Teledental platform went from new design to a live clinic in five months, across ten approved milestones.",
      },
      {
        question: "Will you sign a BAA?",
        answer:
          "Yes. When our team will access, store or transmit protected health information for you, we sign a Business Associate Agreement before that work starts.",
      },
    ],
  },
  about: {
    badge: "About This Service",
    title: "Telehealth products built around the visit, not around the tech",
    paragraphs: [
      "A telehealth app succeeds when a patient can get from sign-up to care without friction and a provider can work a full queue without leaving one screen. We start every project by drawing those two flows, then choose the technology that serves them.",
      "Our team works on live US telehealth platforms every day, including work alongside a client's own CEO, CTO and in-house engineers. That means we have seen where virtual care products break in production: checkout and subscription edge cases, provider queues at peak hours, and patient data crossing into tools that should never see it.",
    ],
    points: [
      "Patient and provider flows designed before any code",
      "Live video, async review, or both in one product",
      "Checkout, subscriptions and refills handled in the same flow",
      "Patient data mapped and protected from the first sprint",
    ],
  },
  whyChooseService: {
    badge: "Care Models",
    title: "The telehealth models we build",
    description:
      "Most virtual care products are one of these, or a mix. Knowing which one you are decides the scope.",
    items: [
      {
        title: "Live video visits",
        description:
          "Patients book or request a visit and meet a provider by video. Includes scheduling, a waiting room, visit notes and payment.",
      },
      {
        title: "Online clinic with async review",
        description:
          "Patients complete an eligibility questionnaire, a licensed provider reviews it in a queue, and an approved plan moves to prescription and fulfilment.",
      },
      {
        title: "Subscription and membership care",
        description:
          "Recurring plans with checkout, renewals, refills and member access to visits, as on a nationwide healthcare membership platform we built.",
      },
      {
        title: "On-demand matching",
        description:
          "A patient who needs care now is matched with the next available provider, the model behind our Teledental build.",
      },
    ],
  },
  features: {
    badge: "What We Build",
    title: "What goes into a telehealth app",
    description:
      "The building blocks we are asked for most. Your scope picks the ones your care model needs.",
    items: [
      {
        title: "Eligibility quiz and intake",
        description:
          "Guided questionnaires that collect history and screen patients before a provider ever sees the case.",
      },
      {
        title: "Provider review queue",
        description:
          "One screen where providers review, approve, message and document, built for a full day of cases.",
      },
      {
        title: "Video visits",
        description:
          "Scheduled or on-demand video with a waiting room, using a video service that signs a BAA.",
      },
      {
        title: "E-prescribing and pharmacy handoff",
        description:
          "Approved plans passed to an e-prescribing or pharmacy partner, with shipping and refill status back in the patient account.",
      },
      {
        title: "Checkout, subscriptions and refills",
        description:
          "Card payments, recurring plans, renewals and refunds, including the edge cases that cause support tickets.",
      },
      {
        title: "Marketing pages and funnels",
        description:
          "Fast landing pages and checkout funnels that connect to the same platform, so growth does not need a second system.",
      },
    ],
  },
  technologies: {
    badge: "Technology",
    title: "The stack behind our telehealth builds",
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
        title: "Telehealth integrations",
        items: ["Video visits", "E-prescribing partners", "EHR (FHIR, HL7)", "Stripe payments"],
      },
      {
        title: "Security",
        items: ["Role-based access", "Audit logs", "Encryption", "BAA-ready vendors"],
      },
    ],
  },
  process: {
    badge: "Our Process",
    title: "How a telehealth project runs",
    description: "From first call to live patients with the same team.",
    steps: [
      {
        number: "01",
        title: "Scope (1 to 2 weeks)",
        description:
          "Your care model, the patient and provider flows, the partners to connect and the compliance needs. You get a written scope and estimate.",
      },
      {
        number: "02",
        title: "Clickable prototype",
        description:
          "Both flows are clickable before build, so your clinicians can walk through a visit and change it early.",
      },
      {
        number: "03",
        title: "Build in milestones",
        description:
          "Working software on a staging site at each milestone, approved by you before the next one starts.",
      },
      {
        number: "04",
        title: "Testing",
        description:
          "Full visit walk-throughs, payment edge cases, access-control checks and a security review before launch.",
      },
      {
        number: "05",
        title: "Launch and support",
        description:
          "Monitoring, fast response to live issues and new features with the same team.",
      },
    ],
  },
  industries: {
    badge: "Who We Build For",
    title: "Telehealth teams we work with",
    description: "Different care models, the same engineering standards.",
    items: [
      {
        title: "Online clinics and DTC care brands",
        description:
          "Brands that sell care online: questionnaire, provider review, prescription and shipping.",
      },
      {
        title: "Telehealth startups",
        description:
          "Founders launching a first virtual care product who need one patient flow and one provider flow live.",
      },
      {
        title: "Dental and specialty practices",
        description:
          "Practices adding virtual consults, emergency visits and online booking.",
      },
      {
        title: "Membership and wellness companies",
        description:
          "Plans that bundle virtual visits, referrals and member dashboards.",
      },
      {
        title: "Multi-location provider groups",
        description:
          "Groups that need scheduling and reporting across organizations and locations.",
      },
      {
        title: "Teams with a stuck telehealth app",
        description:
          "Products built quickly that now block launch or a compliance review, where an audit shows whether to fix or rebuild.",
      },
    ],
  },
  engagement: {
    badge: "Engagement Models",
    title: "Ways to work with us",
    description: "Pick the structure that matches your stage.",
    items: [
      {
        title: "Telehealth MVP",
        description:
          "A first version scoped tightly around one patient flow and one provider flow.",
      },
      {
        title: "Full platform build",
        description:
          "From a care-model concept to a launched telehealth product, with one team and a shared roadmap.",
      },
      {
        title: "Dedicated team",
        description:
          "A full-stack team that works with your CEO, CTO and in-house staff on a telehealth platform that is already live.",
      },
      {
        title: "Audit and rescue",
        description:
          "A review of an existing telehealth app, starting with where patient data is exposed, with a fix-or-rebuild recommendation.",
      },
    ],
  },
  pricing: {
    badge: "Pricing",
    title: "Pricing for telehealth app development",
    description:
      "Cost depends on the care model, platforms and integrations. A scoping call turns your requirements into a written estimate.",
    models: [
      {
        title: "Fixed project (Most common)",
        detail: "Milestone-based pricing",
        note: "Suited to an MVP or a defined release, with payments tied to approved milestones.",
      },
      {
        title: "Dedicated team",
        detail: "Monthly fee for the agreed team",
        note: "For live telehealth platforms that need continuous engineering and fast response.",
      },
      {
        title: "Audit",
        detail: "One-off fixed fee",
        note: "A written review of your existing telehealth app with a prioritized plan.",
      },
    ],
  },
  caseStudies: {
    badge: "Case Studies",
    title: "Telehealth products we have shipped",
    description: "Four of the virtual care platforms our team has built or runs today.",
    items: [
      {
        slug: "teledental",
        title: "Teledental",
        summary:
          "A virtual dental clinic built from scratch in React: onboarding, dashboards, on-demand video visits and payments, live in five months across ten milestones.",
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
        slug: "snatched",
        title: "Snatched",
        summary:
          "A compliance-first telehealth platform for an online care brand.",
        outcome: "",
      },
      {
        slug: "caro-health",
        title: "Caro Health",
        summary:
          "One web platform for a nationwide healthcare membership: instant sign-up, care access by plan, virtual visits, referrals and an analytics dashboard.",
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
    title: "Why telehealth teams choose us",
    description: "Experience with live virtual care products, and a process you can see.",
    items: [
      {
        title: "Live telehealth experience",
        description:
          "Our engineers work on production telehealth platforms with real patients, not just prototypes.",
      },
      {
        title: "Built for HIPAA requirements",
        description:
          "Patient data is mapped, access is role-based, and vendors that touch patient data sign a BAA.",
      },
      {
        title: "You own everything",
        description:
          "Your code, designs and cloud accounts belong to you from the first day.",
      },
      {
        title: "Transparent delivery",
        description:
          "A staging site, milestone demos and a visible backlog, so you always know where the build stands.",
      },
    ],
  },
  faqs: {
    badge: "FAQs",
    title: "Telehealth app development frequently asked questions",
    items: [
      {
        id: "telehealth-cost",
        question: "How much does it cost to build a telehealth app?",
        answer:
          "It depends on the care model, the platforms and the integrations. A video-visit MVP on the web costs less than an online clinic with e-prescribing, pharmacy fulfilment and subscriptions. A scoping call turns your requirements into a written estimate, usually within one to two weeks.",
        defaultOpen: true,
      },
      {
        id: "telehealth-timeline",
        question: "How long does telehealth app development take?",
        answer:
          "Scoping takes one to two weeks. The build depends on scope: our Teledental platform went from new design to a live clinic in five months, across ten approved milestones.",
      },
      {
        id: "telehealth-hipaa",
        question: "Is the app HIPAA compliant?",
        answer:
          "We build for HIPAA requirements: mapped patient data, role-based access, audit logs, encryption and vendors that sign a BAA. No developer can make a company compliant on its own, because compliance also covers your policies, staff training and risk assessments. Your privacy officer or healthcare lawyer owns those decisions.",
      },
      {
        id: "telehealth-eprescribing",
        question: "Can you add e-prescribing and pharmacy fulfilment?",
        answer:
          "Yes. We connect the provider's approved plan to an e-prescribing or pharmacy partner and bring shipping and refill status back into the patient account. The partner is chosen during scoping.",
      },
      {
        id: "telehealth-existing",
        question: "Can you work on our existing telehealth platform?",
        answer:
          "Yes. On Brello Health our dedicated team works with the client's CEO, CTO and in-house engineers across backend, frontend, payments and marketing pages.",
      },
      {
        id: "telehealth-mobile",
        question: "Do we need native mobile apps?",
        answer:
          "Often not at launch. A responsive web app covers most telehealth flows, including video, and is faster to ship. Native apps make sense once you have repeat patients who need notifications and quick access.",
      },
      {
        id: "telehealth-ownership",
        question: "Do we own the code?",
        answer:
          "Yes. You own the code, designs and cloud accounts from the first day.",
      },
    ],
  },
  relatedServices: {
    badge: "Related Services",
    title: "Explore related services",
    items: [
      {
        label: "Healthcare Software Development",
        href: "/industries/healthcare-software-development",
        description: "Patient portals, clinic operations and healthcare SaaS.",
      },
      {
        label: "MVP Development",
        href: "/mvp-development",
        description: "A first version of your product, scoped and shipped fast.",
      },
      {
        label: "Dedicated Development Team",
        href: "/dedicated-development-team",
        description: "A full-stack team for a live telehealth platform.",
      },
    ],
  },
  relatedBlogs: {
    badge: "Resources",
    title: "Helpful guides",
    description: "Reading to help you plan a telehealth product.",
    items: [
      blogLink(
        "HIPAA for Telehealth App Founders",
        "/blog/hipaa-for-telehealth-app-founders",
        "Guide",
      ),
      blogLink(
        "How Much Does MVP Development Cost in 2027?",
        "/blog/mvp-development-cost",
        "Guide",
      ),
      blogLink(
        "Case study: Snatched, a compliance-first telehealth platform",
        "/projects/snatched",
        "Case study",
      ),
    ],
  },
  contactCta: {
    badge: "Get Started",
    title: "Ready to build your telehealth app?",
    description:
      "Tell us about your care model and timeline. You get a written scope and estimate in one to two weeks.",
    primaryCta: { label: "Scope your telehealth app", href: "/scope" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
};
