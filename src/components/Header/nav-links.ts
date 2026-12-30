/**
 * Primary nav labels match Figma CenterNav (node 211-8095).
 * Hrefs map onto existing portfolio routes so functionality is preserved.
 */
export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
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
 * Services menu: three groups named by what the buyer wants.
 * The stack pages in DEDICATED_SUB_NAV_LINKS stay live and are linked from the footer.
 */
export type ServiceMegaGroup = {
  title: string;
  href: string;
  items: readonly NavLink[];
};

export const SERVICE_MEGA_GROUPS: readonly ServiceMegaGroup[] = [
  {
    title: "Build a product",
    href: "/custom-software-development",
    items: [
      { label: "MVP Development", href: "/mvp-development" },
      { label: "Custom Software Development", href: "/custom-software-development" },
      { label: "Vibe Code Rescue", href: "/vibe-code-rescue" },
    ],
  },
  {
    title: "Industries",
    href: "/industries",
    items: [
      { label: "Healthcare Software", href: "/industries/healthcare-software-development" },
      { label: "Telehealth Apps", href: "/industries/telehealth-app-development" },
      { label: "All Industries", href: "/industries" },
    ],
  },
  {
    title: "Extend your team",
    href: "/dedicated-development-team",
    items: [
      { label: "Dedicated Development Team", href: "/dedicated-development-team" },
      { label: "Hire Developers", href: "/hire-developers" },
    ],
  },
] as const;

/** Mobile drawer: the same three groups, each expandable. */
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
