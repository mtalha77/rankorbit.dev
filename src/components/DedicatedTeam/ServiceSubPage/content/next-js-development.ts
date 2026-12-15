import type { ServiceSubPageContent } from "../types";
import { blogLink, relatedServicesFor } from "./shared";

export const nextJsDevelopmentContent: ServiceSubPageContent = {
  slug: "next-js-development",
  meta: {
    title: "Next JS Development Services | Dedicated Next.js Team | RankOrbit",
    description:
      "Dedicated Next.js development team for fast, SEO-ready web applications. Server components, edge rendering, and production delivery from senior RankOrbit engineers.",
  },
  hero: {
    badge: "Dedicated Development Team",
    title: "Next JS Development Services for Fast, Search-Ready Web Apps",
    subtitle:
      "A dedicated team building with the App Router, server components, and edge delivery, so your product loads fast, ranks well, and grows without costly rewrites.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "See Our Work", href: "/projects" },
  },
  quickAnswer: {
    badge: "Quick Answer",
    title: "4 Questions to Ask Before Starting a Next.js Project",
    description:
      "Get clear on scope, integrations, and what your team can review before launch.",
    question: "What should we share to get an accurate estimate?",
    answer:
      "Share your existing site or product, the pages and workflows you want to launch, and any systems they need to connect to. Flag fixed deadlines and unfinished designs so the estimate reflects the work still to be defined.",
    items: [
      {
        question: "What should we share to get an accurate estimate?",
        answer:
          "Share your existing site or product, the pages and workflows you want to launch, and any systems they need to connect to. Flag fixed deadlines and unfinished designs so the estimate reflects the work still to be defined.",
      },
      {
        question: "Can we keep our existing backend?",
        answer:
          "Your existing backend can stay if it supports the new interface. We review your APIs, authentication, and permissions early so you know which integrations can carry over and which need work.",
      },
      {
        question: "Can our team review pages before they go live?",
        answer:
          "We share preview links as features are built. Your team can review pages with real content, test key workflows on different devices, and flag changes before launch.",
      },
      {
        question: "Can we launch the public site before the customer portal?",
        answer:
          "The public site can launch first when its pages work independently of the portal. We check shared sign-in, navigation, and account data to see which pages can go live early and which need to ship together..",
      },
    ],
  },
  about: {
    badge: "About This Service",
    title: "Next.js engineering shaped by how each page renders",
    paragraphs: [
      "Next.js offers many rendering options, and the wrong choice means slow pages, stale data, or expensive hosting. We assign every route the approach that suits its content and traffic.",
      "SEO, metadata, and CMS workflows are part of the build from day one. Your editors get fast pages they can update, and your repo keeps the knowledge and tests.",
    ],
    points: [
      "App Router, server components, and streaming applied with intent",
      "SEO, metadata, and structured data built into every page",
      "Headless CMS integration for editor-friendly publishing",
      "Core Web Vitals measured and improved every sprint",
    ],
  },
  whyChooseService: {
    badge: "Why Next.js",
    title: "Why businesses build on Next.js with us",
    description:
      "The framework is powerful, but results depend on the decisions made around it.",
    items: [
      {
        title: "Performance you can measure",
        description:
          "We set Largest Contentful Paint and interaction budgets before development, then track them in production so regressions surface early.",
      },
      {
        title: "Organic search growth",
        description:
          "Server-rendered HTML, clean URLs, and complete metadata give crawlers what they need and lift visibility for competitive search terms.",
      },
      {
        title: "One codebase, many surfaces",
        description:
          "Marketing pages, logged-in dashboards, and light APIs share one repository, which simplifies deployment and reuse of design components.",
      },
      {
        title: "Smart caching",
        description:
          "Tag-based revalidation and edge caching keep content current while shielding your origin servers when traffic spikes.",
      },
    ],
  },
  features: {
    badge: "What We Build",
    title: "Next.js solutions our team delivers",
    description:
      "From marketing sites to complex authenticated products, these are our most requested capabilities.",
    items: [
      {
        title: "Next JS website development",
        description:
          "Fast marketing and content sites with CMS-driven pages, editor previews, and strong accessibility.",
      },
      {
        title: "SaaS web applications",
        description:
          "Authenticated dashboards using server actions, role-based access, and polished responsive layouts.",
      },
      {
        title: "E-commerce storefronts",
        description:
          "Headless commerce with product search, persistent carts, and optimized image delivery.",
      },
      {
        title: "Multilingual platforms",
        description:
          "Locale routing, translated metadata, and region-aware content for international audiences.",
      },
      {
        title: "Next.js migration services",
        description:
          "Move from the Pages Router or an older framework to the App Router without losing rankings.",
      },
      {
        title: "Performance audits",
        description:
          "A close review of bundles, rendering, and caching, followed by prioritized fixes we implement.",
      },
    ],
  },
  technologies: {
    badge: "Technology Stack",
    title: "The Next.js ecosystem we work in",
    description: "Modern tooling chosen for reliability and developer speed.",
    groups: [
      {
        title: "Framework",
        items: [
          "Next.js",
          "React Server Components",
          "TypeScript",
          "Turbopack",
          "App Router",
        ],
      },
      {
        title: "Content and commerce",
        items: ["Sanity", "Contentful", "Strapi", "Shopify Storefront", "Stripe"],
      },
      {
        title: "Data and auth",
        items: ["Prisma", "PostgreSQL", "Auth.js", "Clerk", "Supabase"],
      },
      {
        title: "Hosting and insight",
        items: ["Vercel", "AWS", "Cloudflare", "Lighthouse CI", "Google Analytics"],
      },
    ],
  },
  process: {
    badge: "Our Process",
    title: "How a Next.js engagement runs",
    description:
      "A structured approach that makes rendering and SEO decisions explicit from the start.",
    steps: [
      {
        number: "01",
        title: "Audit and plan",
        description:
          "We study your traffic, content, search goals, and existing code, then document the rendering and caching approach for each route.",
      },
      {
        number: "02",
        title: "Design system setup",
        description:
          "Shared components, tokens, and layouts go in first, so every later page ships consistently and quickly.",
      },
      {
        number: "03",
        title: "Incremental build",
        description:
          "Features arrive as vertical slices, each released to a preview environment for your review.",
      },
      {
        number: "04",
        title: "Optimize and harden",
        description:
          "Before launch, we tune Core Web Vitals, accessibility, security headers, and error handling.",
      },
      {
        number: "05",
        title: "Launch and iterate",
        description:
          "After release, monitoring, experiments, and content improvements carry on sprint after sprint.",
      },
    ],
  },
  industries: {
    badge: "Industries",
    title: "Industries that benefit from Next.js",
    description:
      "Wherever speed and discoverability affect revenue, Next.js is a strong fit.",
    items: [
      {
        title: "Retail and D2C",
        description:
          "Product pages and landing experiences that load instantly and convert mobile shoppers.",
      },
      {
        title: "Media and publishing",
        description:
          "Busy editorial sites with fast article delivery, subscriptions, and strong search performance.",
      },
      {
        title: "Travel and hospitality",
        description:
          "Searchable inventory, localized content, and booking flows that stay responsive through seasonal load.",
      },
      {
        title: "B2B software",
        description:
          "Product marketing, documentation, and customer portals served from one coherent platform.",
      },
      {
        title: "Real estate",
        description:
          "Listing pages with map search, rich media, and structured data that supports local discovery.",
      },
      {
        title: "Education and edtech",
        description:
          "Course catalogs, learner dashboards, and content hubs that load quickly and are easy to find in search.",
      },
    ],
  },
  engagement: {
    badge: "Engagement Models",
    title: "Working models for Next.js projects",
    description:
      "Choose the structure that fits your roadmap and internal capacity.",
    items: [
      {
        title: "Dedicated Next.js pod",
        description:
          "Engineers, a lead, and QA working as a long-term extension of your digital team.",
      },
      {
        title: "Migration sprint",
        description:
          "A focused engagement that moves an existing site to Next.js with ranking safeguards in place.",
      },
      {
        title: "Performance retainer",
        description:
          "Monthly capacity for optimization, new features, and monitoring of your vital metrics.",
      },
      {
        title: "Hire Next.js developers",
        description:
          "Place engineers inside your team for a set period, then expand or wind down as your roadmap changes.",
      },
    ],
  },
  pricing: {
    badge: "Pricing",
    title: "Pricing for Next.js Development Services",
    description:
      "We scope by outcome and team size, with estimates provided in writing.",
    models: [
      {
        title: "Fixed-price build",
        detail: "Defined scope and timeline",
        note: "Suited to launches such as marketing sites or storefronts with well-understood requirements.",
      },
      {
        title: "Dedicated team",
        detail: "Monthly fee per engineer",
        note: "Best for evolving products with continuous delivery and shared ownership of results.",
      },
      {
        title: "Optimisation retainer",
        detail: "Reserved monthly hours",
        note: "Keeps performance, SEO, and upgrades moving without needing a full team all year.",
      },
    ],
  },
  caseStudies: {
    badge: "Case Studies",
    title: "Next.js results in the field",
    description: "Three projects where framework choices produced measurable gains.",
    items: [
      {
        title: "Retail storefront replatform",
        summary:
          "An online retailer was losing organic traffic because its client-rendered storefront crawled on mobile. RankOrbit moved product and category pages to Next.js with incremental regeneration, kept every URL alive through redirects, and linked a headless CMS for the merchandising team.",
        outcome: "Mobile LCP improved from 4.8 to 1.9 seconds and organic revenue grew 31 percent.",
      },
      {
        title: "Multilingual B2B platform",
        summary:
          "A software company needed documentation, marketing pages, and a customer portal in five languages. Our team delivered one Next.js platform with locale routing, structured data, and logged-in areas sharing a single design system.",
        outcome: "Launch across five markets in fourteen weeks with a 40 percent rise in qualified leads.",
      },
      {
        title: "Travel content hub rebuild",
        summary:
          "A hospitality brand wanted destination pages that ranked well and stayed fast in peak booking seasons. RankOrbit rebuilt the hub in Next.js using ISR, image optimization, and structured data for local search.",
        outcome: "Organic bookings from content pages rose 24 percent in the first quarter after launch.",
      },
    ],
  },
  testimonials: {
    badge: "Testimonials",
    title: "What clients say about our Next.js team",
    description: "Reflections from marketing and engineering leaders.",
    items: [
      {
        quote:
          "Our search traffic had plateaued for a year. After the Next.js migration the pages were faster, rankings recovered, and our editors finally had a pleasant workflow.",
        name: "Laura Whitfield",
        role: "Head of Digital, online retailer",
      },
      {
        quote:
          "The team explained rendering trade-offs in plain language and documented every decision. We now understand our own platform far better.",
        name: "Rohan Mehta",
        role: "CTO, B2B software company",
      },
      {
        quote:
          "They treated performance as a feature, not an afterthought. Lighthouse scores stayed high even as we added dozens of new pages.",
        name: "Elena Petrova",
        role: "Product Manager, travel platform",
      },
    ],
  },
  whyChooseUs: {
    badge: "Why RankOrbit",
    title: "Why teams choose RankOrbit as their Next.js development company",
    description: "Framework expertise paired with commercial awareness.",
    items: [
      {
        title: "SEO-literate engineers",
        description:
          "Our developers understand crawling, indexing, and structured data, so technical decisions back your marketing goals.",
      },
      {
        title: "Measured outcomes",
        description:
          "Performance and conversion targets are agreed at the start and reported on throughout delivery.",
      },
      {
        title: "Long-term partnership",
        description:
          "The same team stays with your product and keeps improving it after launch, rather than handing over and leaving.",
      },
      {
        title: "Transparent communication",
        description:
          "Weekly updates, shared boards, and direct access to engineers keep progress, risks, and next steps clear.",
      },
    ],
  },
  faqs: {
    badge: "FAQs",
    title: "Next.js Development Services: Your Questions Answered",
    items: [
      {
        id: "nextjs-why-over-react",
        question: "Why use Next.js instead of plain React?",
        answer:
          "Plain React renders mostly in the browser, so the first load can lag, and search engines may see less content. Next.js adds server rendering, routing, image handling, and caching on top of React. For content-led or conversion-focused products, that means faster pages and stronger SEO without building the plumbing yourself. For internal tools behind a login, plain React is often enough, and we will say so.",
        defaultOpen: true,
      },
      {
        id: "nextjs-app-router",
        question: "Do you use the App Router or the Pages Router?",
        answer:
          "New projects start on the App Router, which supports server components, streaming, and nested layouts. Existing Pages Router sites can keep running while we migrate routes in stages, starting with the pages that gain most from server rendering. Both routers can live in one project during the transition, so nothing has to stop.",
      },
      {
        id: "nextjs-hosting",
        question: "Where can a Next.js site be hosted?",
        answer:
          "Vercel is the simplest option, particularly for preview deployments and edge caching. We also deploy to AWS, Cloudflare, and Docker-based environments where compliance or cost calls for it. We compare options against your traffic pattern, budget, and existing infrastructure before recommending one.",
      },
      {
        id: "nextjs-cms",
        question: "Can marketing teams update content without developers?",
        answer:
          "Yes. We connect a headless CMS such as Sanity, Contentful, or Strapi, so editors can publish, schedule, and preview pages themselves. Content changes trigger revalidation, so updates appear quickly without a redeploy. Developers are only needed for new templates or components.",
      },
      {
        id: "nextjs-migration",
        question: "Will a migration hurt our search rankings?",
        answer:
          "It should not when it is planned properly. Our Next.js migration services begin with a crawl of your current URLs, a redirect map, and a metadata audit. We keep URLs, titles, canonicals, and structured data intact, release in stages, and watch Search Console closely after each launch so any dip is caught early.",
      },
      {
        id: "nextjs-team-size",
        question: "How big is a typical Next.js team?",
        answer:
          "Most projects start with two or three engineers: a lead and one or two developers, with QA added as the scope grows. Smaller marketing sites may need one engineer, and complex platforms with several surfaces need more. If you plan to hire Next.js developers for an existing team, one senior engineer is a common starting point.",
      },
    ],
  },
  relatedServices: {
    badge: "Related Services",
    title: "Services that pair well with Next.js",
    items: relatedServicesFor([
      "dedicated-development-team",
      "react-development",
      "node-js-development",
    ]),
  },
  relatedBlogs: {
    badge: "Resources",
    title: "Learn more before you start",
    description: "Guides that help you plan a Next.js project with confidence.",
    items: [
      blogLink(
        "Choosing a rendering strategy for each route",
        "/react-development",
        "Guide",
      ),
      blogLink(
        "Next.js migration without losing search rankings",
        "/dedicated-development-team",
        "Process",
      ),
      blogLink(
        "How to hire Next.js developers who understand SEO",
        "/contact",
        "Hiring",
      ),
    ],
  },
  contactCta: {
    badge: "Get Started",
    title: "Let us build your next fast, searchable product",
    description:
      "Share your goals and traffic targets. We will recommend an architecture and team within days.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
};
