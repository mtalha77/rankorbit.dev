/**
 * Primary nav labels match Figma CenterNav (node 211-8095).
 * Hrefs map onto existing portfolio routes so functionality is preserved.
 */
export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
  /** One short line shown under the label in the Services menu. */
  description?: string;
  /** Nested links (Services dropdown / Dedicated flyout). */
  children?: readonly NavLink[];
};

/** Dedicated Team sub-service routes shown under Dedicated in Services nav. */
export const DEDICATED_SUB_NAV_LINKS: readonly NavLink[] = [
  { label: "Hire Full Stack Developers", href: "/hire-full-stack-developers" },
  { label: "Hire Dedicated React Developers", href: "/hire-react-developers" },
  { label: "Next JS Development", href: "/next-js-development" },
  { label: "React Development", href: "/react-development" },
  { label: "Node JS Development", href: "/node-js-development" },
  { label: "React Native Development", href: "/react-native-development" },
  { label: "Python Development", href: "/python-development" },
] as const;

/**
 * Services menu: four groups named by what the buyer wants.
 * The stack pages in DEDICATED_SUB_NAV_LINKS stay live and are linked from the footer.
 */
export type ServiceMegaGroup = {
  title: string;
  href: string;
  items: readonly NavLink[];
};

export const SERVICE_MEGA_GROUPS: readonly ServiceMegaGroup[] = [
  {
    title: "Where are you now?",
    href: "/custom-software-development",
    items: [
      {
        label: "MVP Development",
        href: "/mvp-development",
        description: "A new idea to a first version, in 3 to 12 weeks",
      },
      {
        label: "Custom Software Development",
        href: "/custom-software-development",
        description: "A full product or internal system for a running business",
      },
      {
        label: "Vibe Code Rescue",
        href: "/vibe-code-rescue",
        description: "Fix or finish an app that is already built",
      },
    ],
  },
  {
    title: "What are you building?",
    href: "/ai-mvp-development",
    items: [
      {
        label: "AI Products",
        href: "/ai-mvp-development",
        description: "An AI product tested on real cases before launch",
      },
    ],
  },
  {
    title: "Your industry",
    href: "/industries",
    items: [
      {
        label: "Healthcare",
        href: "/industries/healthcare-software-development",
        description: "Patient platforms, records and billing",
      },
      {
        label: "Telehealth",
        href: "/industries/telehealth-app-development",
        description: "Video visits, booking and prescriptions",
      },
      {
        label: "All industries",
        href: "/industries",
        description: "Fintech, operations and more",
      },
    ],
  },
  {
    title: "How we work",
    href: "/models",
    items: [
      {
        label: "Fixed-scope project",
        href: "/models",
        description: "A written scope and a fixed quote",
      },
      {
        label: "Dedicated team",
        href: "/dedicated-development-team",
        description: "Engineers who join your team monthly",
      },
    ],
  },
] as const;

/** Mobile drawer: the same groups, each expandable. */
export const SERVICE_NAV_LINKS: readonly NavLink[] = SERVICE_MEGA_GROUPS.map(
  (group) => ({ label: group.title, href: group.href, children: group.items }),
);

/** Dedicated Team sub-service hrefs (exact slugs). */
export const DEDICATED_SUB_NAV_HREFS = DEDICATED_SUB_NAV_LINKS.map(
  (link) => link.href,
);

export function isServicePath(pathname: string): boolean {
  const hrefs = [
    ...SERVICE_MEGA_GROUPS.flatMap((group) => group.items.map((item) => item.href)),
    ...DEDICATED_SUB_NAV_HREFS,
  ];
  return hrefs.some(
    (href) => pathname === href || pathname.startsWith(`${href}/`),
  );
}

/** True when pathname matches this link or any nested child. */
export function isNavLinkActive(pathname: string, link: NavLink): boolean {
  if (pathname === link.href || pathname.startsWith(`${link.href}/`)) {
    return true;
  }
  return (
    link.children?.some(
      (child) =>
        pathname === child.href || pathname.startsWith(`${child.href}/`),
    ) ?? false
  );
}

export const PRIMARY_NAV_LINKS: NavLink[] = [
  {
    label: "Services",
    href: "/dedicated-development-team",
    children: SERVICE_NAV_LINKS,
  },
  { label: "Projects", href: "/projects" },
  { label: "Scope", href: "/scope" },
  { label: "About us", href: "/about" },
  { label: "Blogs", href: "/blog" },
];

/** Secondary links kept from the previous drawer (not in Figma CenterNav). */
export const SECONDARY_NAV_LINKS: NavLink[] = [
  {
    label: "Rank Orbit AI",
    href: "https://www.rankorbit.ai/",
    external: true,
  },
  { label: "Figma", href: "/figma" },
  { label: "Contact Us", href: "/contact" },
  { label: "Book a Call", href: "/book" },
];

export const BOOK_HREF = "/book" as const;
