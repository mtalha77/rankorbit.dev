/**
 * Existing shadow values from the Rank Orbit codebase.
 * Prefer these exact strings when recreating Figma so output stays identical.
 */

export const shadows = {
  /** CSD form focus ring */
  csdFocusRing: "0_0_0_3px_rgba(5,255,133,0.35)",
  csdFocusRingClass: "shadow-[0_0_0_3px_rgba(5,255,133,0.35)]",

  /** Scope / hire modals */
  csdModal: "0_24px_60px_-24px_rgba(12,16,19,0.28)",
  csdModalClass: "shadow-[0_24px_60px_-24px_rgba(12,16,19,0.28)]",
  csdHireCard: "0_24px_50px_-28px_rgba(12,16,19,0.4)",
  csdHireCardClass: "shadow-[0_24px_50px_-28px_rgba(12,16,19,0.4)]",

  /** Landing page white shell */
  csdPageShell: "0_12px_32px_-20px_rgba(12,16,19,0.35)",
  csdPageShellClass: "shadow-[0_12px_32px_-20px_rgba(12,16,19,0.35)]",

  /** Site header pill */
  csdHeader: "0_8px_30px_rgba(12,16,19,0.08)",
  csdHeaderClass: "shadow-[0_8px_30px_rgba(12,16,19,0.08)]",

  /** Soft card elevations used on landings */
  csdCardSoft: "0_16px_40px_-24px_rgba(12,16,19,0.28)",
  csdCardSoftClass: "shadow-[0_16px_40px_-24px_rgba(12,16,19,0.28)]",
  csdCardLift: "0_18px_40px_-28px_rgba(12,16,19,0.28)",
  csdCardLiftClass: "shadow-[0_18px_40px_-28px_rgba(12,16,19,0.28)]",
  csdWhyHighlight: "0_22px_50px_-30px_rgba(12,16,19,0.55)",
  csdWhyHighlightClass: "shadow-[0_22px_50px_-30px_rgba(12,16,19,0.55)]",
  csdServiceGrid: "0_10px_32px_rgba(12,16,19,0.08)",
  csdServiceGridClass: "shadow-[0_10px_32px_rgba(12,16,19,0.08)]",

  /** Light micro shadows */
  soft06: "0px_0px_15px_rgba(0,0,0,0.06)",
  soft06Class: "shadow-[0px_0px_15px_rgba(0,0,0,0.06)]",
  soft09: "0px_0px_15px_rgba(0,0,0,0.09)",
  soft09Class: "shadow-[0px_0px_15px_rgba(0,0,0,0.09)]",
  soft12: "0px_0px_22px_rgba(0,0,0,0.12)",
  soft12Class: "shadow-[0px_0px_22px_rgba(0,0,0,0.12)]",

  /** Tailwind `shadow-lg` used on portfolio ModelsCards / PortfolioSection */
  portfolioCardClass: "shadow-lg",
} as const;
