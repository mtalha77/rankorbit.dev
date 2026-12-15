/**
 * Existing spacing / container values from the Rank Orbit codebase.
 * These match Tailwind class strings already used in components —
 * exported for reuse; do not invent new scales.
 */

/** Max-width wrappers already in use */
export const containers = {
  /** Portfolio home/models/projects rail */
  portfolioMax: "max-w-[120rem]",
  /** Custom-software / hire / industries / vibe landings */
  customSoftwareMax: "max-w-7xl",
  /** Narrower content (testimonials mid breakpoint, etc.) */
  content6xl: "max-w-6xl",
  content5xl: "max-w-5xl",
  content4xl: "max-w-4xl",
  content3xl: "max-w-3xl",
  /** Scope / hire form modals */
  scopeModal: "max-w-[680px]",
  hireModal: "max-w-[520px]",
  hireFormCard: "max-w-[400px]",
  hireFormCardSm: "max-w-[440px]",
} as const;

/** Horizontal padding patterns already repeated */
export const sectionPaddingX = {
  portfolio: "px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12",
  customSoftware: "px-4 sm:px-8",
  bookHeader: "px-6 sm:px-8",
} as const;

/** Vertical section rhythm already in use */
export const sectionPaddingY = {
  portfolioDefault: "py-16",
  portfolioScope: "py-10 sm:py-14 md:py-20",
  customSoftware: "py-16 sm:py-20",
  customSoftwareCompact: "py-10 sm:py-12",
  customSoftwareLoose: "py-14 sm:py-16",
} as const;

/** Common gap utilities already used */
export const gaps = {
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
  xl: "gap-8",
} as const;

/** Ready-made section shell class fragments (appearance-preserving strings) */
export const sectionShell = {
  portfolioWide: `mx-auto ${containers.portfolioMax} ${sectionPaddingX.portfolio}`,
  customSoftwareWide: `mx-auto ${containers.customSoftwareMax}`,
} as const;
