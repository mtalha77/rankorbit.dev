/**
 * Homepage FAQ copy — Figma Rank-Dev.
 */

export const FAQ_BADGE = "FAQ";

export const FAQ_HEADING = "Frequently Asked Questions?";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  /** First item shown open in the static Figma pass. */
  defaultOpen?: boolean;
};

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "what-we-do",
    question: "What does Rank Orbit Dev do?",
    answer:
      "We design and build custom digital products, including websites, mobile apps, SaaS platforms, CRMs and internal tools, client portals, workflow automation, and AI-powered solutions. We help businesses turn ideas into software that fits how they work.",
    defaultOpen: true,
  },
  {
    id: "refine-idea",
    question: "Can you help refine an idea before development?",
    answer:
      "Yes. We start with a 45-minute discovery session covering your product, stack, and first-sprint goal, and you leave with a one-page brief. We then build prototypes in Figma, so the flow, layout, and feel are validated before any code is written.",
  },
  {
    id: "process",
    question: "What does your process look like?",
    answer:
      "Four steps:\n01. Discovery: a deep dive into your goals, ending with a one-page brief.\n02. Prototype: low-to-high fidelity designs in Figma.\n03. Build: senior engineers shipping production code, with CI/CD, QA, and weekly releases.\n04. Launch: go-live support, SEO and AI-search setup, and ongoing iteration.",
  },
  {
    id: "timeline",
    question: "How long does a project take?",
    answer:
      "It depends on the scope of what you’re building. Share your idea on a call and we’ll outline the plan and timeline for your project, so you’re not working from a generic estimate.",
  },
  {
    id: "industries",
    question: "Which industries do you work in?",
    answer:
      "We have built products for healthcare and telehealth, real estate and property services, e-commerce and retail, and education and e-learning. Because we already know these industries, you don’t need to spend weeks explaining how your business works.",
  },
  {
    id: "get-started",
    question: "How do we get started?",
    answer:
      "Book a 30-minute call. After it, you’ll receive a team proposal in your inbox the same day.",
  },
] as const;
