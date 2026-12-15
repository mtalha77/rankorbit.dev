/**
 * Existing motion / transition values from the Rank Orbit codebase.
 * Sources: scroll-reveal, booking clients, ScopeConfigurator, SmoothScroll, Preloader, CSS.
 */

/** Shared Framer Motion cubic-bezier already copied in multiple files */
export const easeOutExpo = [0.22, 1, 0.36, 1] as const;

/** Alternate easings already used (PDF modal, CSS slides) */
export const easings = {
  outExpo: easeOutExpo,
  outQuart: [0.16, 1, 0.3, 1] as const,
  slideBg: "cubic-bezier(0.99, 1, 0.92, 1)",
  slideFigure: "cubic-bezier(0.19, 1, 0.22, 1)",
  slideTitleIn: "cubic-bezier(0.77, 0, 0.175, 1)",
} as const;

/** Durations in seconds (Framer Motion / CSS) already in use */
export const durations = {
  instant: 0.1,
  fast: 0.2,
  quick: 0.25,
  snappy: 0.28,
  short: 0.3,
  chip: 0.35,
  pdfPanel: 0.38,
  medium: 0.45,
  pdfModal: 0.42,
  half: 0.55,
  thankYou: 0.6,
  section: 0.7,
  revealItem: 0.9,
  reveal: 0.95,
  heroLine: 0.9,
  lenis: 1.25,
  isoRingSpin: 24,
  csdFaqMs: 320,
  csdCallRing: 2.8,
  /** Loading screen ready-gate (see Preloader PRELOADER_MIN/MAX_MS). */
  preloaderMs: 1400,
} as const;

/** Soft ease for Lenis duration-based scrolls (anchors, scrollTo) */
const lenisEasing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

/**
 * Desktop / trackpad Lenis — mobile uses native scroll (see SmoothScroll).
 */
export const lenisOptions = {
  /** Higher lerp = snappier / lighter; lower = heavier silk */
  lerp: 0.12,
  smoothWheel: true,
  autoRaf: true,
  overscroll: true,
  duration: durations.lenis,
  easing: lenisEasing,
  syncTouch: false,
  wheelMultiplier: 1,
} as const;

/** ScrollReveal defaults already in scroll-reveal.tsx */
export const scrollRevealDefaults = {
  duration: durations.reveal,
  itemDuration: durations.revealItem,
  ease: easeOutExpo,
  y: 24,
  itemY: 28,
  itemScale: 0.98,
  amount: 0.18,
  staggerAmount: 0.1,
  blurPx: 6,
  viewportMargin: "0px 0px -6% 0px",
} as const;

/** Common CSS transition utility class already repeated */
export const transitionClasses = {
  colors200: "transition-colors duration-200",
  default: "transition",
  duration200: "transition duration-200",
  duration300: "transition duration-300",
} as const;
