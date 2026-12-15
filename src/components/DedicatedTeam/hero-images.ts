/**
 * Full-bleed hero photography per dedicated / service / MVP page.
 * Each slug gets a distinct asset — no shared collab stock across services.
 */

export const HERO_IMAGE = {
  dedicated: "/dedicated/heroes/hero-dedicated-team.jpg",
  mvp: "/dedicated/heroes/hero-mvp.jpg",
  about: "/dedicated/heroes/hero-about.jpg",
  scope: "/dedicated/heroes/hero-scope.jpg",
  blog: "/dedicated/heroes/hero-blog-v6.jpg",
  legal: "/dedicated/heroes/hero-legal.jpg",
  hireReact: "/dedicated/heroes/hero-hire-react.jpg",
  react: "/dedicated/heroes/hero-react.jpg",
  fullStack: "/dedicated/heroes/hero-full-stack.jpg",
  nextjs: "/dedicated/heroes/hero-nextjs.jpg",
  nodejs: "/dedicated/heroes/hero-nodejs.jpg",
  reactNative: "/dedicated/heroes/hero-react-native.jpg",
  python: "/dedicated/heroes/hero-python.jpg",
} as const;

export type HeroImageSrc = (typeof HERO_IMAGE)[keyof typeof HERO_IMAGE];

const BY_SLUG: Record<string, HeroImageSrc> = {
  "dedicated-development-team": HERO_IMAGE.dedicated,
  "mvp-development": HERO_IMAGE.mvp,
  about: HERO_IMAGE.about,
  scope: HERO_IMAGE.scope,
  blog: HERO_IMAGE.blog,
  legal: HERO_IMAGE.legal,
  privacy: HERO_IMAGE.legal,
  terms: HERO_IMAGE.legal,
  "hire-react-developers": HERO_IMAGE.hireReact,
  "react-development": HERO_IMAGE.react,
  "hire-full-stack-developers": HERO_IMAGE.fullStack,
  "next-js-development": HERO_IMAGE.nextjs,
  "node-js-development": HERO_IMAGE.nodejs,
  "react-native-development": HERO_IMAGE.reactNative,
  "python-development": HERO_IMAGE.python,
};

/** Resolve the hero photograph for a page slug. */
export function resolveHeroImage(slug: string): HeroImageSrc {
  return BY_SLUG[slug] ?? HERO_IMAGE.dedicated;
}
