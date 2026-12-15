/**
 * Copy + step data for homepage “How it works” (Figma Rank-Dev).
 */

export const HOW_IT_WORKS_BADGE = "How it works";

export const HOW_IT_WORKS_HEADING = "How We Bring Your Idea to Life";

export const HOW_IT_WORKS_DESCRIPTION =
  "We understand your business, plan around your goals, and build custom software with clarity at every step.";

export type HowItWorksStepId = "discovery" | "prototype" | "build" | "launch";

export type HowItWorksStep = {
  id: HowItWorksStepId;
  number: string;
  title: string;
  description: string;
  /** Desktop grid placement around the central dial. */
  placement: "top-left" | "top-right" | "bottom-right" | "bottom-left";
};

export const HOW_IT_WORKS_STEPS: readonly HowItWorksStep[] = [
  {
    id: "discovery",
    number: "01",
    title: "Discovery",
    description:
      "A 45-minute deep-dive into your product, stack, and first-sprint goal. We leave with a one-page brief.",
    placement: "top-left",
  },
  {
    id: "prototype",
    number: "02",
    title: "Prototype",
    description:
      "Low-to-high fidelity prototypes in Figma. Flow, hierarchy, and feel are validated before any code is written.",
    placement: "top-right",
  },
  {
    id: "build",
    number: "03",
    title: "Build",
    description:
      "Senior engineers working in your repo and shipping to production, with CI/CD, QA, and weekly releases. No hand-offs.",
    placement: "bottom-right",
  },
  {
    id: "launch",
    number: "04",
    title: "Launch",
    description:
      "Go-live support, SEO, AI-search optimization, and ongoing iteration. One team from first commit to scale.",
    placement: "bottom-left",
  },
] as const;
