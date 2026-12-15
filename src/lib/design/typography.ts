/**
 * Existing typography values from the Rank Orbit codebase.
 * Sources: `src/app/layout.tsx`, `src/styles/index.css`,
 * `src/app/custom-software-development/landing.css`,
 * `src/app/hire-developers/landing.css`.
 *
 * Two systems stay separate — do not unify fonts until intentional.
 */

export const fontFamilies = {
  /** Local Ambient — portfolio headings via `h1–h6` in index.css */
  ambient: "var(--font-ambient), ui-sans-serif, system-ui, sans-serif",
  /** Glory — portfolio body / Tailwind `font-sans` */
  glory: '"Glory", ui-sans-serif, system-ui, sans-serif',
  /** Archivo — Tailwind `font-heading`; CSD headings */
  archivo: '"Archivo", ui-sans-serif, system-ui, sans-serif',
  /** Merriweather — Tailwind `font-serif` */
  merriweather: '"Merriweather", ui-serif, Georgia, serif',
  /** Geist — CSD landing body */
  geist: '"Geist", Arial, Helvetica, sans-serif',
  geistMono: '"Geist Mono", ui-monospace, monospace',
  /** Source Serif 4 — hire `.font-feature` */
  sourceSerif: '"Source Serif 4", ui-serif, Georgia, serif',
} as const;

/** Ambient weights loaded in `src/app/layout.tsx` via next/font/local */
export const ambientWeights = [400, 500, 700] as const;

/**
 * Google Fonts weights loaded in root layout `<link>`.
 * Keep in sync with that stylesheet URL if you change loading.
 */
export const googleFontWeights = {
  archivo: [400, 500, 600, 700, 800] as const,
  geist: [400, 500, 600, 700] as const,
  geistMono: [400, 500, 600, 700] as const,
  glory: [300, 400, 500, 600, 700, 800] as const,
  merriweather: [300, 400, 700] as const,
  sourceSerif: [400, 600, 700] as const,
} as const;

/** Root `html` font-size already in use */
export const rootFontSize = {
  portfolioPx: 17,
  customSoftwarePx: 16,
} as const;

/**
 * Tailwind / CSS utility hooks already wired:
 * - `font-sans` → Glory (`@theme` in index.css)
 * - `font-serif` → Merriweather
 * - `font-heading` → Archivo
 * - Ambient applied to `h1–h6` in portfolio CSS (overridden to Archivo under `html.csd-active`)
 */
export const typographyHooks = {
  sans: "font-sans",
  serif: "font-serif",
  heading: "font-heading",
  feature: "font-feature",
} as const;
