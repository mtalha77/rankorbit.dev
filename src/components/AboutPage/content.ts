/** Copy for the standalone /about page. */

import { BOOK_HREF } from "@/components/Header/nav-links";
import { INNOVATION_IMAGES } from "@/lib/media";
import { PROJECTS } from "@/lib/projects";

export const ABOUT_PAGE = {
  hero: {
    eyebrow: "About Rank Orbit Dev",
    title:
      "We help businesses turn ideas into polished digital products, with careful design and dependable engineering behind every release.",
    subtitle:
      "We help businesses turn ideas into polished digital products, with careful design and dependable engineering behind every release.",
    primaryCta: { label: "Book a Call", href: BOOK_HREF },
    secondaryCta: { label: "See Our Work", href: "/projects" },
  },

  whoWeAre: {
    heading: "Who we are",
    description:
      "At Rank Orbit Dev, we build digital products that matter to the people who use them. Our designers, strategists, and engineers work as one team to create scalable solutions that help businesses move faster, work smarter, and grow with confidence.",
  },

  storyline: {
    badge: "Story",
    title: "Our storyline",
    description:
      "We began with a few product pods and grew into dedicated squads. Here is a quick look at how Rank Orbit Dev became the studio it is today.",
    items: [
      {
        id: "2023",
        year: "2023",
        title: "Studio takes shape",
        description:
          "We were a small crew building real software for founders. The same people worked on a project from the first brief to production, and nothing was handed off to another agency.",
        imageSrc: INNOVATION_IMAGES.innovation,
        imageAlt: "Early Rank Orbit Dev product collaboration",
      },
      {
        id: "2024",
        year: "2024",
        title: "Dedicated pods, harder domains",
        description:
          "Healthcare and operations-heavy products taught us to place senior engineers inside our clients' tools, with clear ownership and a release every week.",
        imageSrc: INNOVATION_IMAGES.technology,
        imageAlt: "Building dedicated product teams",
      },
      {
        id: "2025",
        year: "2025",
        title: "MVPs that become standing teams",
        description:
          "Test your idea fast, then keep the people who now understand your product. We build focused MVPs and stay on as an ongoing pod within one studio.",
        imageSrc: INNOVATION_IMAGES.development,
        imageAlt: "MVP development and shipping",
      },
      {
        id: "now",
        year: "Now",
        title: "Senior-first, software you own",
        description:
          "Our way of working hasn't changed. We join your team, take shared responsibility for results, and leave the code in your repo so the product can keep growing after launch.",
        imageSrc: INNOVATION_IMAGES.growth,
        imageAlt: "Growing products with Rank Orbit Dev",
      },
    ],
  },

  team: {
    description:
      "At Rank Orbit Dev, design and engineering skills sit side by side. We work as one close team, and that is how strong ideas turn into well-built products.",
  },

  featuredWork: {
    badge: "Work",
    title: "Featured delivery",
    description:
      "A selection of product work from teams that joined founders and operators on the ground.",
    items: PROJECTS.slice(0, 3).map((project) => {
      if (project.slug === "boxypack") {
        return {
          slug: project.slug,
          title: "BoxyPack",
          subtitle: "Brand & product experience",
          description:
            "We shaped the brand, interface, and visual design for BoxyPack, aiming for clarity, strong packaging presence, and one cohesive digital experience.",
          year: project.year,
          imageSrc: project.heroSrc,
          href: `/projects/${project.slug}`,
        };
      }
      if (project.slug === "maverickmotors") {
        return {
          slug: project.slug,
          title: "Maverickmotors",
          subtitle: "Automotive digital presence",
          description:
            "We shaped the campaign and web experience for Maverickmotors, aiming for motion, craft, and a bold identity across every touchpoint.",
          year: project.year,
          imageSrc: project.heroSrc,
          href: `/projects/${project.slug}`,
        };
      }
      if (project.slug === "villagerithm") {
        return {
          slug: project.slug,
          title: "VillageRithm",
          subtitle: "Community & platform UX",
          description:
            "We shaped the product and visual design for VillageRithm, aiming to connect rhythm, community, and a calm, usable interface.",
          year: project.year,
          imageSrc: project.heroSrc,
          href: `/projects/${project.slug}`,
        };
      }
      return {
        slug: project.slug,
        title: project.title,
        subtitle: project.subtitle,
        description: project.description,
        year: project.year,
        imageSrc: project.heroSrc,
        href: `/projects/${project.slug}`,
      };
    }),
    allHref: "/projects",
    allLabel: "All projects",
  },

  beliefs: {
    badge: "How we work",
    title: "What we believe",
    description:
      "A handful of working principles, not a mission poster. This is how we behave on your product.",
    items: [
      {
        id: "senior-first",
        title: "Senior-first, always",
        description:
          "People with real shipping experience lead every pod. You get good judgment and reliable delivery, and nobody learns on your budget.",
      },
      {
        id: "you-own-it",
        title: "You own the software",
        description:
          "Your code lives in your repo, and the IP stays with you once you've paid. You end up with a product you can run, extend, and keep.",
      },
      {
        id: "no-handoffs",
        title: "No hand-offs mid-flight",
        description:
          "The same people stay from discovery to launch. What they learn builds up over time and doesn't reset with every sprint or contractor change.",
      },
      {
        id: "embed",
        title: "We embed in your world",
        description:
          "We use your tools, follow your routines, and overlap with your hours. Our dedicated squad acts as part of your team, not as a black-box agency.",
      },
    ],
  },

  whoFor: {
    badge: "Fit",
    title: "Who we're for",
    description:
      "For operators who need product capacity but don't want to build a full in-house engineering team from the ground up.",
    items: [
      {
        id: "founders",
        title: "Founders shipping an MVP",
        description:
          "Your idea is validated, and your first users are clear. A focused team can take you to a live product without hiring a whole department.",
      },
      {
        id: "operators",
        title: "Operators with a roadmap",
        description:
          "Your product work carries on after launch. You need steady senior capacity for months, not a one-off project that gets dropped on you.",
      },
      {
        id: "industries",
        title: "Teams in complex domains",
        description:
          "Healthcare, real estate, e-commerce, education: we bring industry context, so you don't spend your time explaining the basics.",
      },
    ],
    closing:
      "Unsure whether we're a fit? A short call will tell you quickly.",
  },
} as const;
