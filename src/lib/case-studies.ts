/**
 * Long-form case study stories shown under the hero on /projects/[slug].
 * Facts come from project records and each client's public site; client
 * quotes are only the ones the client gave (Clutch, published testimonials).
 */

export type CaseStudySection = {
  heading: string;
  paragraphs?: string[];
  bullets?: { title?: string; text: string }[];
  steps?: { title?: string; text: string }[];
};

export type CaseStudyLink = { label: string; href: string };

export type CaseStudyImage = {
  src: string;
  alt: string;
  label: string;
  caption?: string;
  /** A tall full-page capture: the device screen scrolls through it. */
  scroll?: boolean;
};

export type CaseStudy = {
  /** One-sentence summary shown first. */
  lead: string;
  /** Headline results, shown as large figures. Real numbers only. */
  stats: { value: string; label: string }[];
  /** Desktop view shown on the 3D laptop in the page hero (first entry). Empty with phones set shows phones only. */
  showcase: CaseStudyImage[];
  /** Mobile views on 3D phones: the first beside the laptop, the second behind it. Phones only: shown as a fan. */
  phones?: CaseStudyImage[];
  glance: { label: string; value: string; href?: string }[];
  sections: CaseStudySection[];
  quote?: { text: string; name: string; role: string; href?: string; logo?: { src: string; alt: string; width: number; height: number } };
  sources?: CaseStudyLink[];
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "brello-health": {
    stats: [
      { value: "10", label: "Products moved to brand URLs" },
      { value: "0", label: "Broken links after the move" },
      { value: "<3 min", label: "Response time on live issues" },
    ],
    showcase: [
      { src: "/projects/case-studies/brello-scroll.webp", label: "Product page", alt: "Brello Health product page with plan selection and checkout", scroll: true },
    ],
    phones: [
      { src: "/projects/case-studies/brello-mscroll.webp", label: "Mobile product page", alt: "Brello Health product page on a phone", scroll: true },
    ],
    lead:
      "Brello Health sells GLP-1 weight-loss and wellness programs online, with new orders and renewals every day. Our dedicated full-stack team works side by side with Brello's CEO, CTO and in-house tech teams on the whole platform: the backend and frontend, the Stripe revenue side, the marketing pages, and a move from WordPress to Payload CMS and a new Nexus checkout on AWS, all while the business keeps selling.",
    glance: [
      { label: "Client", value: "Brello Health, part of Allia Health Group", href: "https://brellohealth.com" },
      { label: "Industry", value: "Telehealth: weight loss and longevity" },
      { label: "Our role", value: "Dedicated full-stack team, working with Brello's CEO, CTO and tech teams" },
      { label: "Stack", value: "Payload CMS, Nexus checkout, AWS, Vercel edge, Stripe" },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Brello's store, checkout and subscriptions ran on WordPress and WooCommerce. To launch offers and test pages faster, the team chose a modern stack.",
          "The catch: patients buy and renew every day, prescription orders must reach the prescribing partner correctly, and some products follow state rules, such as separate California versions. Nothing could go down during the move.",
        ],
      },
      {
        heading: "What we built",
        bullets: [
          { title: "A modern content layer.", text: "The new homepage from Figma, About, FAQ, Contact, the states page, 12 legal pages and the blog, all moved to Payload CMS." },
          { title: "High-converting product pages.", text: "A buy-box-first design with prices and FAQs managed in the CMS, express checkout, and campaign pages for 3- and 6-month plans." },
          { title: "Brand-led URLs with zero broken links.", text: "10 products moved to new brand URLs, with 301 redirects at both the app and the edge." },
          { title: "One catalog across three systems.", text: "Product versions kept identical in WordPress, Nexus and Payload, including state-specific versions." },
          { title: "A de-risked checkout switch.", text: "An A/B split between the old and new checkout before full cutover." },
          { title: "Tracking that never drops.", text: "GA4, consent management, Triple Whale, Everflow affiliates and Friendbuy referrals, plus a cleaner order handoff to the prescribing partner." },
          { title: "The revenue side.", text: "Stripe payments and subscriptions, where every renewal and checkout has to be right the first time." },
          { title: "Marketing pages.", text: "Campaign and landing pages built and shipped for Brello's growth team." },
        ],
      },
      {
        heading: "How we work",
        bullets: [
          { title: "On call for live issues.", text: "With high-volume revenue flowing every day, availability matters. Our team responds to real-time issues in under 3 minutes, including emergencies." },
          { title: "One team with theirs.", text: "We work directly with Brello's CEO and CTO, alongside their in-house tech teams, on every request across backend, frontend and payments." },
          { title: "Page by page, not big bang.", text: "Edge routing sends each page to the old or new system, so there is no risky launch day." },
          { title: "Real sessions reviewed daily.", text: "We watch Microsoft Clarity recordings every day to catch checkout friction before it costs a sale." },
          { title: "Inside the client's process.", text: "Tickets in their Linear, pull requests reviewed with their engineers, separate development, staging and production branches, and Loom walkthroughs for sign-off." },
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Brello has an engineering partner it can count on at any hour, across its whole platform. It is replacing its commerce stack while it keeps selling and renewing every day: new products and offers go live straight from the CMS, every old link still works, live issues get a response in under 3 minutes, and the new checkout is proven against the old one before it takes over.",
        ],
      },
    ],
    sources: [{ label: "brellohealth.com", href: "https://brellohealth.com" }],
  },

  snatched: {
    stats: [
      { value: "10", label: "Treatments on one platform" },
      { value: "Every", label: "Release passes a HIPAA check" },
      { value: "Staging", label: "First, before production" },
    ],
    showcase: [
      { src: "/projects/case-studies/snatched-scroll.webp", label: "Homepage", alt: "Snatched telehealth homepage and treatment catalog", scroll: true },
    ],
    phones: [
      { src: "/projects/case-studies/snatched-mobile.webp", label: "Mobile homepage", alt: "Snatched homepage on a phone" },
      { src: "/projects/case-studies/snatched-protocols-mobile.webp", label: "Protocols", alt: "Snatched treatment list on a phone with prices" },
    ],
    lead:
      "Snatched is a LegitScript-certified telehealth brand selling clinician-prescribed weight-loss and peptide treatments across the US. We built its platform from scratch: the admin system its staff run the business from, the design, and a release process where every change passes a HIPAA check before it reaches patients.",
    glance: [
      { label: "Client", value: "Snatched, operated by Northfork Brands LLC", href: "https://joinsnatched.com" },
      { label: "Industry", value: "Telehealth: weight loss and peptides" },
      { label: "Our role", value: "Full-stack engineering and design" },
      { label: "Care model", value: "Online intake, licensed US clinicians, licensed US pharmacy" },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Snatched runs a regulated business: patients complete an online intake, licensed clinicians decide on treatment, and a licensed pharmacy ships the medication.",
          "Ten products, state-by-state rules and ad platforms that watch telehealth closely mean the platform has to be fast to change and careful by default. One careless release can cost an ad account or patient trust.",
        ],
      },
      {
        heading: "What we built",
        bullets: [
          { title: "An admin dashboard", text: "for the Snatched team, with roles so each person sees only what their job needs." },
          { title: "Team invitations", text: "so new staff join with the right access from day one." },
          { title: "Audit logs", text: "that record who did what, ready for any compliance review." },
          { title: "Design work", text: "across the brand's patient-facing experience." },
        ],
      },
      {
        heading: "How we work",
        bullets: [
          { title: "Staging first, always.", text: "Every change ships to a staging site before production." },
          { title: "A HIPAA check on every release.", text: "Nothing reaches patients until it passes the team's HIPAA rule set." },
          { title: "Tracked to the ticket.", text: "Work runs through dozens of tickets, so the client sees exactly what shipped and when." },
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Snatched has a platform its team can run and grow with confidence: role-based access, a full audit trail, and a release process built around compliance rather than bolted on afterwards.",
        ],
      },
    ],
    sources: [{ label: "joinsnatched.com", href: "https://joinsnatched.com" }],
  },

  teledental: {
    stats: [
      { value: "5 mo", label: "From new design to live clinic" },
      { value: "10", label: "Approved milestones" },
      { value: "24/7", label: "Virtual dental care" },
    ],
    showcase: [
      { src: "/projects/case-studies/teledental-scroll.webp", label: "Homepage", alt: "Teledental homepage for live video dentist consultations", scroll: true },
    ],
    phones: [
      { src: "/projects/case-studies/teledental-mscroll.webp", label: "Mobile homepage", alt: "Teledental homepage on a phone", scroll: true },
    ],
    lead:
      "Teledental connects patients with certified teledentists for virtual consults and emergency dental care, from home, 24/7. We built the platform from scratch in React, milestone by milestone: onboarding, dashboards, video visits, payments and an on-demand model that matches a patient with an available dentist.",
    glance: [
      { label: "Client", value: "Teledental, US dental telehealth", href: "https://teledental.com" },
      { label: "Users", value: "Patients, dentists, admins" },
      { label: "Platform", value: "Web" },
      { label: "Delivered", value: "Five months, in ten milestones" },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Teledental was ready for its next stage: a fresh Figma design, a faster experience and stronger visibility in search. The client wanted a React team that could deliver that first, then keep building the product as the business grew.",
        ],
      },
      {
        heading: "What we built",
        steps: [
          { title: "A fast front end", text: "built from the new Figma design and tuned for page speed and search." },
          { title: "Onboarding for both sides:", text: "patient and dentist sign-up and profile management." },
          { title: "Run-the-clinic dashboards:", text: "a dentist dashboard, CRM screens and admin messaging." },
          { title: "On-demand care:", text: "a flow that connects a patient with an available dentist, with video consultations and payments built in." },
        ],
      },
      {
        heading: "How we worked",
        bullets: [
          { title: "Value from week one.", text: "Each milestone shipped working features the client could use straight away." },
          { title: "Foundation first.", text: "Speed and search were built in from the start, so every new feature landed on a solid base." },
          { title: "Ten approved milestones.", text: "The client reviewed and signed off each step before the next began." },
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "In five months, Teledental went from design to a live virtual dental clinic: patients book and pay for video visits, dentists run their day from their own dashboard, and admins see everything in one place.",
        ],
      },
    ],
    quote: {
      text: "We needed booking, payments, dashboards, and video in one product. RankOrbit delivered the full telehealth system we run on.",
      name: "Dr. Ed",
      role: "Teledental",
    },
  },

  "caro-health": {
    stats: [
      { value: "~3 mo", label: "Kickoff to completion" },
      { value: "50", label: "States served" },
    ],
    showcase: [
      { src: "/projects/case-studies/caro-desktop.webp", label: "Homepage", alt: "Caro Health homepage" },
    ],
    lead:
      "Caro Health offers virtual visits with physicians, 24/7, in all 50 states, for one flat monthly fee. We built the web platform that ties membership, visits, referrals, payments and analytics into one product, in about three months.",
    glance: [
      { label: "Client", value: "Caro Health, US healthcare membership", href: "https://mycarohealth.com" },
      { label: "Users", value: "Members, care providers, admins" },
      { label: "Platform", value: "Web" },
      { label: "Delivered", value: "About three months, March to May 2026" },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Caro sells healthcare as a membership, not insurance: four plans from $29 to $129 a month, covering virtual primary and urgent care, behavioral health, care advocacy and prescription discounts.",
          "It needed one product simple enough for members to join instantly, with referrals, analytics and payments the team could actually run.",
        ],
      },
      {
        heading: "What we built",
        bullets: [
          { title: "Instant membership sign-up.", text: "Members pick a plan with no paperwork and pay in the same flow." },
          { title: "Care access by plan.", text: "What each member can use follows the plan they chose." },
          { title: "Virtual visits and referrals", text: "handled inside the product." },
          { title: "An analytics dashboard", text: "showing members, visits and referrals in one view." },
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Caro launched a nationwide healthcare membership that members join in minutes and the team runs from one place, delivered in about three months.",
        ],
      },
    ],
    quote: {
      text: "It went beyond basic telehealth. Referrals, analytics, and payments all sit in one product our team can actually use.",
      name: "Kevin",
      role: "Caro Health",
      logo: { src: "/client-logos/caro-health.png", alt: "Caro Health", width: 338, height: 74 },
    },
    sources: [{ label: "mycarohealth.com", href: "https://mycarohealth.com" }],
  },

  araya: {
    stats: [
      { value: "1+ yr", label: "Same team, still shipping" },
      { value: "Day 1 & 4", label: "Automated patient follow-ups" },
      { value: "Multi", label: "Tenant and location setup" },
    ],
    showcase: [
      { src: "/projects/case-studies/araya-cover.webp", label: "Araya", alt: "Araya multi-tenant healthcare operations platform" },
    ],
    lead:
      "Araya runs healthcare operations across organizations and locations: insurance verification, checkout and follow-up texts to patients after discharge. We built it from scratch as a fully working MVP on a cloud-ready microservices stack, and more than a year later the same team keeps extending it.",
    glance: [
      { label: "Client", value: "SapientLogic (Araya platform)" },
      { label: "Users", value: "Location staff, admins, patients" },
      { label: "Since", value: "September 2025, ongoing" },
      { label: "Stack", value: "Next.js, TypeScript, NestJS microservices, Postgres on AWS, Auth0" },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "The client did not want a throwaway prototype. They needed an MVP that worked like a finished product and could scale: many organizations and many locations, each with its data kept separate, and insurance verification built into the daily workflow.",
        ],
      },
      {
        heading: "What we built",
        bullets: [
          { title: "Multi-tenant organizations and locations,", text: "each managing its own setup and data." },
          { title: "Insurance verification and checkout", text: "inside the staff workflow." },
          { title: "Automated post-discharge follow-ups.", text: "Staff choose a location and a Day 1 or Day 4 message, personalise it with the patient's first name, and send every due text in one click." },
          { title: "Opt-out protection.", text: "An activity list shows each patient as Waiting, Due or Opted out, so opted-out patients are never messaged." },
        ],
      },
      {
        heading: "How we worked",
        bullets: [
          { title: "Built to grow.", text: "Microservices from the start, so new modules such as texting were added without rewrites." },
          { title: "Proven building blocks.", text: "Auth0 for sign-in and managed Postgres and storage on AWS, so time goes into features, not infrastructure." },
          { title: "Total visibility.", text: "Written daily updates and a short write-up for every feature shipped." },
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Araya grew from MVP into a platform its team relies on, and more than a year in, new modules still ship on the foundation laid at the start, with no rebuild.",
        ],
      },
    ],
    quote: {
      text: "Multi-tenant complexity and insurance verification are hard. RankOrbit built a system that scales with us.",
      name: "Femi Adeyemo",
      role: "Araya",
    },
  },

  "alter-house": {
    stats: [
      { value: "5.0", label: "Verified Clutch rating" },
      { value: "5", label: "Download formats per pattern" },
      { value: "Live", label: "With paying subscribers" },
    ],
    showcase: [
      { src: "/projects/case-studies/altr-scroll.webp", label: "Homepage", alt: "ALTR HOUSE homepage, live pattern generator and plans", scroll: true },
    ],
    phones: [
      { src: "/projects/case-studies/altr-mobile.webp", label: "Mobile homepage", alt: "ALTR HOUSE homepage on a phone" },
      { src: "/projects/case-studies/altr-generator-mobile.webp", label: "Pattern generator", alt: "ALTR HOUSE live pattern generator on a phone" },
    ],
    lead:
      "ALTR HOUSE turns a sewist's own body measurements into a custom sewing pattern, online. We built the entire platform: the pattern generation engine, user accounts, the Design Studio and checkout. It launched to paying subscribers and earned a verified 5.0 review on Clutch.",
    glance: [
      { label: "Client", value: "ALTR HOUSE, Texas", href: "https://altrhouse.com" },
      { label: "Users", value: "Sewists of every skill level" },
      { label: "Our role", value: "Full website and platform build" },
      { label: "Clutch rating", value: "5.0 for quality, schedule, cost and willingness to refer", href: "https://clutch.co/profile/rank-orbit-dev" },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Most sewing patterns are graded from a standard size, so real bodies need alterations. ALTR HOUSE wanted a scalable platform that turns measurements and style choices into a pattern that fits, with a smooth path from customization to download.",
        ],
      },
      {
        heading: "What we built",
        bullets: [
          { title: "A pattern generation engine", text: "that creates made-to-measure patterns for styles such as T-shirts, tank tops, skirts, knit shorts and baby pants." },
          { title: "Every format makers use:", text: "SVG master, tiled US Letter and A4 PDFs, a single-sheet A0 PDF and a projector SVG." },
          { title: "The Design Studio:", text: "saved measurements, so users generate new styles or update sizing without re-entering anything." },
          { title: "Accounts and checkout", text: "for a free first pattern, one-time packs and monthly, quarterly or yearly memberships." },
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "The platform supports dozens of garment variations, generates patterns in multiple downloadable formats, and launched to paying subscribers.",
        ],
      },
    ],
    quote: {
      text: "Rank Orbit Dev's project management is amazing.",
      name: "Rickey Jasper II",
      role: "Co-Founder, ALTR HOUSE (verified Clutch review)",
      href: "https://clutch.co/profile/rank-orbit-dev",
    },
    sources: [
      { label: "altrhouse.com", href: "https://altrhouse.com" },
      { label: "Clutch review", href: "https://clutch.co/profile/rank-orbit-dev" },
    ],
  },

  task: {
    stats: [
      { value: "758", label: "Automated tests" },
      { value: "94", label: "Test suites" },
      { value: "2", label: "App stores, live" },
    ],
    showcase: [
      { src: "/projects/case-studies/task-scroll.webp", label: "Product site", alt: "TASK marketplace website", scroll: true },
    ],
    phones: [
      { src: "/projects/case-studies/task-mscroll.webp", label: "Mobile site", alt: "TASK website on a phone", scroll: true },
    ],
    lead:
      "TASK is a mobile marketplace on iOS and Android where brands post paid tasks and independent taskers complete them. We built the backend, the admin dashboard and the mobile app, with AI that turns keyword data into a campaign plan and a two-way sync with partner platform RankBell, all backed by 758 automated tests.",
    glance: [
      { label: "Product", value: "TASK, on the App Store and Google Play", href: "https://jointask.app" },
      { label: "Users", value: "Brands, taskers, admins and RankBell" },
      { label: "Platforms", value: "iOS, Android, web admin" },
      { label: "Quality", value: "758 automated tests across 94 suites" },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Brands launching a product need real people to search their keywords, buy, and give honest feedback, with proof and reporting on every step. TASK turns that into a managed marketplace, and every campaign number has to match on TASK and on its partner platform, RankBell.",
        ],
      },
      {
        heading: "What we built",
        bullets: [
          { title: "AI campaign proposals.", text: "An AI coach turns Helium10 keyword data into a priced plan the brand can publish." },
          { title: "Tasks with proof.", text: "Taskers follow step-by-step instructions, submit proof, and are paid once an admin accepts the work." },
          { title: "Quality control.", text: "New brand tasks wait for admin approval before taskers see them." },
          { title: "Configurable platform fees,", text: "a percentage or fixed amount set by admins." },
          { title: "Smart surveys.", text: "AI detects the product's category and picks the right survey template from a shared question bank." },
          { title: "Two-way RankBell sync.", text: "Campaigns, keywords, units, tasker slots, orders, feedback and final reports stay in step on both platforms." },
        ],
      },
      {
        heading: "The hardest part",
        paragraphs: [
          "The RankBell integration. Both platforms had to agree on every number, and orders that failed before a campaign went live had to retry safely without repeating the error. We built and tested that sync end to end on staging before every release.",
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "TASK is live on both app stores with a steady release cadence, and 758 automated tests mean new features ship without breaking what brands and taskers rely on.",
        ],
      },
    ],
    quote: {
      text: "Connecting brands and taskers with AI in the middle made the marketplace feel current and ready to grow.",
      name: "Hussein",
      role: "TASK",
    },
    sources: [{ label: "jointask.app", href: "https://jointask.app" }],
  },

  quatta: {
    stats: [
      { value: "4.9", label: "App Store rating" },
      { value: "124", label: "Ratings" },
      { value: "9", label: "Releases in 2026" },
    ],
    showcase: [
    ],
    phones: [
      { src: "/projects/case-studies/quatta-screen-1.webp", label: "Money Health Score", alt: "Quatta Money Health Score screen" },
      { src: "/projects/case-studies/quatta-screen-2.webp", label: "Missions", alt: "Quatta missions screen with XP progress" },
      { src: "/projects/case-studies/quatta-screen-3.webp", label: "Leak scan", alt: "Quatta leak scan screen" },
      { src: "/projects/case-studies/quatta-screen-4.webp", label: "Onboarding", alt: "Quatta agent onboarding screen" },
    ],
    lead:
      "Quatta scores your financial health, then hands you small daily missions to close the gaps. We built it in Flutter for iOS and Android from the founder's Figma design, with an AI assistant and a coaching dashboard, and we have kept shipping updates since launch. It holds a 4.9 out of 5 rating from 124 App Store ratings.",
    glance: [
      { label: "Client", value: "Quatta, founder Anna Palomino", href: "https://apps.apple.com/app/id6755897717" },
      { label: "Platforms", value: "iOS and Android apps, web admin dashboard" },
      { label: "App Store rating", value: "4.9 out of 5 from 124 ratings" },
      { label: "Releases", value: "9 App Store versions in 2026" },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Financial strategist Anna Palomino saw that her clients knew the money rules but did not act on them, and that many finance apps did not fit how people in Jamaica, her first market, earn and bank.",
          "Her answer was a \u201ccommand hub\u201d built on behavioural missions instead of spreadsheets, named after the patois for \u201cquarter\u201d: one focused quarter of action.",
        ],
      },
      {
        heading: "What we built",
        bullets: [
          { title: "Money Health Score:", text: "an assessment of income predictability, spending, debt, emergency readiness and confidence." },
          { title: "Daily missions:", text: "a gap-finding engine picks the next mission, and the score updates live as users complete them, with points and rewards." },
          { title: "An AI assistant", text: "with a knowledge base, plus a resource library and in-app subscriptions." },
          { title: "A coaching dashboard", text: "where admins assign and adjust missions per user." },
          { title: "Constant improvement:", text: "the Command Center, stocks and portfolio, an ideal income calculator, debt payoff plans, leak scans, overspend alerts and Face ID." },
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Quatta launched publicly in March 2026 and holds a 4.9 out of 5 App Store rating from 124 ratings, with 9 releases since. PostHog analytics give the founder monthly reports on how users move through the app.",
        ],
      },
    ],
    quote: {
      text: "Shipping to the App Store with real-time financial data is a different bar. The numbers on screen are the ones our users act on.",
      name: "Anna Palomino",
      role: "Founder, Quatta",
    },
    sources: [
      { label: "Quatta on the App Store", href: "https://apps.apple.com/app/id6755897717" },
      { label: "Jamaica Observer, 4 March 2026", href: "https://www.jamaicaobserver.com/2026/03/04/new-fintech-platform-quatta-billed-simplify-finance-market-public/" },
    ],
  },

  maverickmotors: {
    stats: [
      { value: "2", label: "Contracts won" },
      { value: "4", label: "Key pages redesigned" },
      { value: "3", label: "Screen sizes polished" },
    ],
    showcase: [
      { src: "/projects/case-studies/maverick-scroll.webp", label: "Homepage", alt: "Maverick Motors homepage with vehicle search and cash offer", scroll: true },
    ],
    phones: [
      { src: "/projects/case-studies/maverick-mscroll.webp", label: "Mobile homepage", alt: "Maverick Motors homepage on a phone", scroll: true },
    ],
    lead:
      "Maverick Motors sells cars fully online from the Dallas-Fort Worth area, so its website is its showroom. We polished every page, from the front end to the backend, working in step with the client's other teams, and the client came back with a second contract to rebuild four key pages from a new design.",
    glance: [
      { label: "Client", value: "Maverick Motors, Lewisville, Texas", href: "https://maverickmotors.us" },
      { label: "Users", value: "Car buyers, sellers and trade-ins" },
      { label: "Our role", value: "Full-stack polish of every page, then a four-page redesign" },
      { label: "Stack", value: "React, Tailwind CSS, Figma" },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "The site already offered inventory search, a payment estimator, financing, a 30-second instant cash offer, trade-ins and an AI assistant. The client wanted it to go \u201cfrom functional to flawless\u201d, because for a dealership with no walk-in showroom, every screen has to earn the buyer's trust.",
        ],
      },
      {
        heading: "What we did",
        steps: [
          { title: "A full review of every page", text: "against one layout grid and spacing scale." },
          { title: "Pixel-level polish", text: "across mobile, tablet and desktop." },
          { title: "Every interaction state made clear:", text: "hover, focus, disabled and micro-animations." },
          { title: "Accessibility basics:", text: "visible focus states and a sensible keyboard order." },
          { title: "Reusable Tailwind components,", text: "so new pages stay consistent." },
          { title: "Front end and backend in step:", text: "changes planned and shipped together with the client's other teams." },
          { title: "A four-page revamp", text: "built from the client's new Figma design." },
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "The site now looks and behaves consistently on every screen size, and the client trusted the result enough to award a follow-on contract for the four-page redesign.",
        ],
      },
    ],
    sources: [{ label: "maverickmotors.us", href: "https://maverickmotors.us" }],
  },
};

export function getCaseStudy(slug: string): CaseStudy | null {
  return CASE_STUDIES[slug] ?? null;
}
