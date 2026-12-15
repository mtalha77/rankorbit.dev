import type { ServiceSubPageContent } from "../types";
import { blogLink } from "./shared";

export const reactNativeDevelopmentContent: ServiceSubPageContent = {
  slug: "react-native-development",
  meta: {
    title: "React Native App Development Services | RankOrbit",
    description:
      "One team, one codebase, two polished apps. We build, release, and maintain React Native products that feel native and reach both app stores on the same schedule.",
  },
  hero: {
    badge: "Dedicated Development Team",
    title: "React Native App Development Services for iOS and Android",
    subtitle:
      "One team, one codebase, two polished apps. We build, release, and maintain React Native products that feel native and reach both app stores on the same schedule.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "See Our Work", href: "/projects" },
  },
  quickAnswer: {
    badge: "Quick Answer",
    title: "4 Questions to Ask Before Starting a React Native App",
    description:
      "Plan the first release around what users need to do and what your team can support.",
    question: "What should we include in the first version?",
    answer:
      "Start with the task users open the app to complete, such as booking an appointment or submitting a field report. We map the screens, permissions, and integrations that task needs, then identify what can wait for a later release.",
    items: [
      {
        question: "What should we include in the first version?",
        answer:
          "Start with the task users open the app to complete, such as booking an appointment or submitting a field report. We map the screens, permissions, and integrations that task needs, then identify what can wait for a later release.",
      },
      {
        question: "Can we keep the accounts from our existing web product?",
        answer:
          "If your current sign-in system supports mobile access, customers can use their existing accounts. We review sign-in, password recovery, and session handling early so you know what can carry over and what needs mobile-specific work.",
      },
      {
        question: "Which phones should we prioritize for testing?",
        answer:
          "Start with the devices your customers or staff already use. For a field app, that might include company-issued phones with older operating systems. For a consumer app, audience data can help narrow the mix of screen sizes and OS versions.",
      },
      {
        question: "What do we need to provide for app store submission?",
        answer:
          "Set up access to your Apple and Google developer accounts and identify who can approve the listing. Share your brand assets, support contact, and privacy policy early so your team has time to review the submission materials.",
      },
    ],
  },
  about: {
    badge: "About This Service",
    title: "Mobile products built for app stores, devices, and real users",
    paragraphs: [
      "Mobile is unforgiving. Slow apps get deleted, and a single crash can drag down your rating. From the first sprint, we test on real devices, profile startup time, and plan for weak connections.",
      "You get one codebase for iOS and Android, native modules where they matter, and release pipelines that make store submissions routine. If you already have a web app, we can share logic with it.",
    ],
    points: [
      "One codebase for iOS and Android with native-quality behavior",
      "Native modules written where platform features demand them",
      "Automated builds, beta channels, and staged store rollouts",
      "Shared logic with your existing React web applications",
    ],
  },
  whyChooseService: {
    badge: "Why React Native",
    title: "Why companies choose React Native",
    description:
      "React Native remains a strong choice for cross-platform apps when the team designs for real devices and store delivery.",
    items: [
      {
        title: "Lower total cost",
        description:
          "One shared codebase means one team builds and maintains both apps, so you avoid paying for two separate native teams.",
      },
      {
        title: "Simultaneous launches",
        description:
          "Features reach iOS and Android together, so half of your customers never wait weeks for an update.",
      },
      {
        title: "Native feel",
        description:
          "Real native views, platform gestures, and smooth animations give users the experience they expect, not a website in a wrapper.",
      },
      {
        title: "Instant fixes",
        description:
          "Over-the-air updates let us push JavaScript fixes in minutes, without waiting on a full store review cycle.",
      },
    ],
  },
  features: {
    badge: "What You Get",
    title: "Cross-platform app development services our team delivers",
    description:
      "Every engagement is shaped around your product, but these capabilities are available from day one.",
    items: [
      {
        title: "Offline-first experiences",
        description:
          "Local storage and background sync let users keep working without a signal, and their changes merge safely once they reconnect.",
      },
      {
        title: "Push notifications",
        description:
          "Segmented, deep-linked messages through Firebase and APNs, with preference controls and analytics.",
      },
      {
        title: "Payments and subscriptions",
        description:
          "In-app purchases, Apple Pay, Google Pay, and card flows that follow store policies.",
      },
      {
        title: "Device hardware access",
        description:
          "Camera, location, biometrics, Bluetooth, and sensors connected through well-tested native bridges.",
      },
      {
        title: "Secure authentication",
        description:
          "Biometric login, secure token storage, and single sign-on that meet enterprise requirements.",
      },
      {
        title: "App store management",
        description:
          "Listings, screenshots, review responses, compliance forms, and staged rollouts, all handled for you.",
      },
    ],
  },
  technologies: {
    badge: "Technology Stack",
    title: "React Native toolchain",
    description: "Modern, well-supported tools for reliable mobile delivery.",
    groups: [
      {
        title: "App framework",
        items: ["React Native", "Expo", "TypeScript", "Hermes", "Reanimated"],
      },
      {
        title: "Navigation and state",
        items: [
          "React Navigation",
          "Redux Toolkit",
          "Zustand",
          "TanStack Query",
          "MMKV",
        ],
      },
      {
        title: "Native services",
        items: [
          "Firebase",
          "Push notifications",
          "Sentry",
          "RevenueCat",
          "Maps SDKs",
        ],
      },
      {
        title: "Release pipeline",
        items: ["Fastlane", "EAS Build", "TestFlight", "CodePush", "Detox"],
      },
    ],
  },
  process: {
    badge: "Our Process",
    title: "From concept to app store",
    description:
      "A short, structured path from first conversation to store approval.",
    steps: [
      {
        number: "01",
        title: "Product and UX discovery",
        description:
          "We pin down your audience, core user journeys, platform priorities, and constraints such as offline use or hardware access.",
      },
      {
        number: "02",
        title: "Design and prototype",
        description:
          "Platform-aware designs and an interactive prototype go in front of real users before development ramps up.",
      },
      {
        number: "03",
        title: "Build and device testing",
        description:
          "Every two weeks, a new build lands on your phone, tested across a range of real iOS and Android devices.",
      },
      {
        number: "04",
        title: "Beta and store submission",
        description:
          "We fold in closed beta feedback, then prepare assets, handle compliance, and respond to reviewers until the app is approved.",
      },
      {
        number: "05",
        title: "Monitor and improve",
        description:
          "Crash reports, analytics, and ratings steer ongoing updates, and staged rollouts keep each release low risk.",
      },
    ],
  },
  industries: {
    badge: "Industries",
    title: "Mobile apps across industries",
    description:
      "Our experience covers consumer brands and operational tools alike.",
    items: [
      {
        title: "Health and wellness",
        description:
          "Habit tracking, telehealth, and wearable-connected experiences that respect privacy requirements.",
      },
      {
        title: "Food delivery and retail",
        description:
          "Ordering, loyalty, and live tracking apps tuned for quick, thumb-friendly use.",
      },
      {
        title: "Field services",
        description:
          "Offline-capable job management, checklists, photos, and signatures for teams working on site.",
      },
      {
        title: "Fitness and sports",
        description:
          "Workout tracking, community features, and streaming content with motion and sensor integration.",
      },
      {
        title: "Banking and finance",
        description:
          "Secure account access, card controls, and transfers with biometric protection and clear feedback.",
      },
      {
        title: "Travel and mobility",
        description:
          "Booking, ride tracking, and itinerary apps that stay clear and responsive on the move.",
      },
    ],
  },
  engagement: {
    badge: "Engagement Models",
    title: "Engagement options for mobile projects",
    description: "Pick the structure that fits your product stage.",
    items: [
      {
        title: "Mobile product team",
        description:
          "Engineers, QA, and a designer deliver your app end to end, with regular releases after launch.",
      },
      {
        title: "App launch package",
        description:
          "A time-boxed build of your first version for both stores, plus a plan for the next phase.",
      },
      {
        title: "Hire React Native developers",
        description:
          "Specialists join your team for platform-specific work, upgrades, or performance rescues.",
      },
      {
        title: "Staff augmentation",
        description:
          "Extend your mobile team with React Native engineers for a set period, then adjust as releases demand.",
      },
    ],
  },
  pricing: {
    badge: "Pricing",
    title: "React Native app development cost and pricing",
    description:
      "Estimates reflect screens, integrations, and platform requirements, and they are always in writing.",
    models: [
      {
        title: "Dedicated mobile team",
        detail: "Monthly fee for assigned engineers",
        note: "Best for evolving apps with regular releases, support, and feature experiments.",
      },
      {
        title: "Fixed-scope launch (Most common)",
        detail: "Price per agreed milestone",
        note: "Fits first releases with clear requirements and a target date for store approval.",
      },
      {
        title: "Maintenance plan",
        detail: "Monthly retainer for upkeep",
        note: "Covers OS updates, dependency upgrades, crash fixes, and small improvements after launch.",
      },
    ],
  },
  caseStudies: {
    badge: "Case Studies",
    title: "React Native projects delivered",
    description: "Three apps where a shared codebase gave a real advantage.",
    items: [
      {
        title: "Wellness subscription app",
        summary:
          "A wellness brand wanted to launch on iOS and Android at the same time, with video content, reminders, and subscriptions. Our team built it in React Native with offline downloads, RevenueCat billing, and personalized notifications, then released it through staged store rollouts.",
        outcome: "",
      },
      {
        title: "Field inspection tool",
        summary:
          "An engineering services company needed inspectors to capture photos, notes, and signatures where there was no coverage. RankOrbit built an offline-first app with background sync, conflict resolution, and secure device management for the client's IT team.",
        outcome: "",
      },
      {
        title: "Retail loyalty companion",
        summary:
          "A retail chain wanted a loyalty and offers app for both stores, with barcode scanning, push campaigns, and secure account linking. RankOrbit shipped a React Native app with shared UI and platform-specific payment hooks.",
        outcome: "",
      },
    ],
  },
  testimonials: {
    badge: "Testimonials",
    title: "What clients say about our React Native work",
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
    title: "Why choose our React Native app development company",
    description: "Experience, accountability, and flexibility in one partnership.",
    items: [
      {
        title: "Real device focus",
        description:
          "We test on an actual device lab, not just simulators, so performance and layout problems show up before your users find them.",
      },
      {
        title: "Native when needed",
        description:
          "Our engineers can write Swift and Kotlin modules, so platform limits never push you into a poor compromise.",
      },
      {
        title: "End-to-end ownership",
        description:
          "From design to store listing to post-launch monitoring, one accountable team covers the full mobile lifecycle.",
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
    title: "React Native development questions",
    items: [
      {
        id: "rn-native-vs",
        question: "Should I choose React Native or fully native development?",
        answer:
          "React Native suits most business, consumer, and workflow apps, with faster delivery and shared maintenance. Fully native can be the better call for graphics-heavy games or apps that rely on the newest platform features. We go through your requirements openly and recommend what serves your product.",
        defaultOpen: true,
      },
      {
        id: "rn-expo",
        question: "Do you use Expo or the bare React Native workflow?",
        answer:
          "Most new projects start on Expo because it simplifies builds, updates, and upgrades, and development builds still allow custom native code. If your needs call for a deeply customized native setup, we use the bare workflow.",
      },
      {
        id: "rn-timeline",
        question: "How long does it take to build a mobile app?",
        answer:
          "A focused first version usually takes twelve to twenty weeks, covering design, development, testing, and store submission. Payments, offline sync, or hardware integrations add time. After discovery, you receive a detailed estimate.",
      },
      {
        id: "rn-backend",
        question: "Can you build the backend for the app too?",
        answer:
          "Yes. Our team builds the APIs, authentication, and data layer your app needs, often with Node.js. You can keep everything with one team or have us connect the app to a backend you already run, with clear API documentation either way.",
      },
      {
        id: "rn-stores",
        question: "How do you handle store approvals and updates?",
        answer:
          "We prepare listings, screenshots, and compliance forms, then submit and respond to reviewer feedback until the app is approved. Later releases go out through staged rollouts, and over-the-air updates cover JavaScript fixes that do not need a new store review.",
      },
      {
        id: "rn-maintain",
        question: "Who maintains the app after release?",
        answer:
          "We can. A maintenance plan covers OS updates, dependency upgrades, crash fixes, and small improvements. You can also keep the mobile team on a monthly basis for regular releases, or hand the app to your own developers with documentation and a knowledge transfer.",
      },
    ],
  },
  relatedServices: {
    badge: "Related Services",
    title: "Pair mobile with these services",
    items: [
      {
        label: "Dedicated Development Team",
        href: "/dedicated-development-team",
        description: "Cross-functional pods built around your roadmap.",
      },
      {
        label: "React Development",
        href: "/react-development",
        description:
          "Scalable single-page apps and component systems built with React.",
      },
      {
        label: "Node JS Development",
        href: "/node-js-development",
        description:
          "Reliable APIs, real-time services, and backends powered by Node.js.",
      },
    ],
  },
  relatedBlogs: {
    badge: "Resources",
    title: "Mobile planning guides",
    description: "Useful reading before you commission an app.",
    items: [
      blogLink(
        "React Native versus native: a practical comparison",
        "/dedicated-development-team",
        "Guide",
      ),
      blogLink(
        "What to look for when hiring a mobile app team",
        "/hire-react-developers",
        "Hiring",
      ),
      blogLink(
        "Sharing code between a React web app and mobile app",
        "/react-development",
        "Process",
      ),
    ],
  },
  contactCta: {
    badge: "Get Started",
    title: "Ready to build your mobile app?",
    description:
      "Tell us about your product and timeline. We will propose a team shape and share a realistic plan within days.",
    primaryCta: { label: "Book a Call", href: "/book" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
};
