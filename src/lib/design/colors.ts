/**
 * Existing color values from the Rank Orbit codebase.
 * Two parallel palettes — do not merge until a deliberate visual unification.
 *
 * Sources: `src/styles/index.css`, `tailwind.config.js`,
 * `src/app/custom-software-development/landing.css`,
 * `src/app/hire-developers/landing.css`, and landing component hex usage.
 */

/** Portfolio / home / models / projects theme */
export const portfolioColors = {
  primary: "#04e885",
  primaryDisplay: "#04E885",
  purple: "#4c29cf",
  yellow: "#fbb040",
  backgroundDark: "#000000",
  backgroundLight: "#f4f4f5",
  foregroundDark: "#ededed",
  foregroundLight: "#0a0a0a",
  shellDark: "#0a0a0a",
  slidesSliding: "#171717",
} as const;

/**
 * Custom-software / hire / industries / vibe-rescue landings (light CSD theme).
 * Note: accent `#05FF85` differs from portfolio primary `#04e885` — intentional for now.
 */
export const customSoftwareColors = {
  ink: "#0C1013",
  inkMuted: "#555555",
  inkHover: "#161b1f",
  accent: "#05FF85",
  accentDeep: "#049B56",
  accentAlt: "#05C46C",
  surface: "#F5F7F6",
  surfaceSoft: "#F8F8F7",
  surfaceMint: "#F4FBF7",
  surfacePanel: "#F5F7F6",
  white: "#FFFFFF",
  placeholder: "#B7BCB9",
  borderMuted: "rgba(85, 85, 85, 0.2)",
  focusRing: "rgba(5, 255, 133, 0.35)",
  greenWashFrom: "#E7FFF3",
  greenWashTo: "#7DFFC0",
  greenWashMid: "#5EE8A0",
  greenWashEnd: "#C8FFE4",
  brownLabel: "#8A5A3B",
} as const;

/** Shared brand aliases used across both systems (do not collapse greens yet). */
export const brandColors = {
  portfolioPrimary: portfolioColors.primary,
  customSoftwareAccent: customSoftwareColors.accent,
  purple: portfolioColors.purple,
  yellow: portfolioColors.yellow,
} as const;
