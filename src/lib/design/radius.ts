/**
 * Existing border-radius values from the Rank Orbit codebase.
 * Counts reflect current usage; keep both systems as-is.
 */

export const radius = {
  /** Filled / outline pill CTAs (portfolio + CSD) */
  full: "9999px",
  /** Tailwind `rounded-full` */
  fullClass: "rounded-full",
  /** ScopeConfigurator cards, CSD option chips */
  control: "10px",
  controlClass: "rounded-[10px]",
  /** CSD text fields + filled submit in forms */
  field: "14px",
  fieldClass: "rounded-[14px]",
  /** Tailwind `rounded-2xl` portfolio cards */
  card2xlClass: "rounded-2xl",
  /** CSD cards / modals (mobile) */
  card24: "24px",
  card24Class: "rounded-[24px]",
  /** CSD cards / modals (desktop emphasis) */
  card28: "28px",
  card28Class: "rounded-[28px]",
  /** Occasional mid sizes already present */
  card16Class: "rounded-[16px]",
  card18Class: "rounded-[18px]",
  card20Class: "rounded-[20px]",
} as const;
