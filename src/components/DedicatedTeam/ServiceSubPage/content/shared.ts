import type {
  ServiceBlogLink,
  ServiceRelatedLink,
  ServiceSubPageSlug,
} from "../types";

export const ALL_SERVICE_LINKS: readonly (ServiceRelatedLink & {
  slug: ServiceSubPageSlug | "dedicated-development-team";
})[] = [
  {
    slug: "hire-full-stack-developers",
    label: "Hire Full Stack Developers",
    href: "/hire-full-stack-developers",
    description:
      "End-to-end engineers who own features from database to browser.",
  },
  {
    slug: "hire-react-developers",
    label: "Hire Dedicated React Developers",
    href: "/hire-react-developers",
    description:
      "Senior React engineers embedded in your team for product interfaces.",
  },
  {
    slug: "next-js-development",
    label: "Next JS Development",
    href: "/next-js-development",
    description:
      "Fast, SEO-ready web applications built on the Next.js framework.",
  },
  {
    slug: "react-development",
    label: "React Development",
    href: "/react-development",
    description:
      "Scalable single-page apps and component systems built with React.",
  },
  {
    slug: "node-js-development",
    label: "Node JS Development",
    href: "/node-js-development",
    description:
      "Reliable APIs, real-time services, and backends powered by Node.js.",
  },
  {
    slug: "react-native-development",
    label: "React Native Development",
    href: "/react-native-development",
    description:
      "Cross-platform iOS and Android apps from a single shared codebase.",
  },
  {
    slug: "python-development",
    label: "Python Development",
    href: "/python-development",
    description:
      "Python backends, data pipelines, and AI-ready services at scale.",
  },
  {
    slug: "healthcare-software-development",
    label: "Healthcare Software Development",
    href: "/industries/healthcare-software-development",
    description:
      "Telehealth, patient portals, and clinic software built for HIPAA requirements.",
  },
  {
    slug: "telehealth-app-development",
    label: "Telehealth App Development",
    href: "/industries/telehealth-app-development",
    description:
      "Video visits, online clinics, and subscription care apps for virtual care brands.",
  },
  {
    slug: "dedicated-development-team",
    label: "Dedicated Development Team",
    href: "/dedicated-development-team",
    description: "Full cross-functional pods for your roadmap.",
  },
];

/** All service links except the current page (includes the dedicated team hub). */
export function siblingServices(excludeSlug: string): ServiceRelatedLink[] {
  return ALL_SERVICE_LINKS.filter((item) => item.slug !== excludeSlug).map(
    ({ label, href, description }) => ({ label, href, description }),
  );
}

/** Pick the dedicated team hub plus specific sibling pages, in order. */
export function relatedServicesFor(
  slugs: readonly (ServiceSubPageSlug | "dedicated-development-team")[],
): ServiceRelatedLink[] {
  return slugs.flatMap((slug) => {
    const match = ALL_SERVICE_LINKS.find((item) => item.slug === slug);
    return match
      ? [
          {
            label: match.label,
            href: match.href,
            description: match.description,
          },
        ]
      : [];
  });
}

/** Resource / blog cards always land on the portfolio blog index. */
export function blogLink(
  label: string,
  href: string,
  meta: string,
): ServiceBlogLink {
  return { label, href, meta };
}
