/** Shared blog page copy (posts come from MongoDB). */

export const BLOG_PAGE = {
  hero: {
    title: "Blog",
    subtitle:
      "Notes from the studio on building products, hiring engineers, and shipping software that stays reliable.",
    primaryCta: { label: "Browse articles", href: "#blog-posts" },
    secondaryCta: { label: "Book a Call", href: "/book" },
    searchPlaceholder: "Search articles…",
    searchCta: "Search",
  },
  feed: {
    badge: "Journal",
    title: "Latest from the studio",
    description:
      "Short reads on product engineering, team models, and the decisions that count long after launch.",
  },
  sidebar: {
    featuredTitle: "Featured",
    latestTitle: "Latest",
  },
  detail: {
    backLabel: "Back to blog",
    backHref: "/blog",
    ctaLabel: "Book a Call",
    ctaHref: "/book",
  },
} as const;
