/** Copy for the standalone /scope page. */

export const SCOPE_PAGE = {
  hero: {
    title: "Scope Your Product",
    subtitle:
      "Describe what you plan to build and see a recommended stack, timeline, and architecture notes. Then book a call, and we'll shape it into a proposal.",
    primaryCta: { label: "Start Scoping", href: "#scope-configurator" },
    secondaryCta: { label: "Book a Call", href: "/book" },
  },
  faqs: [
    {
      id: "scope-estimate",
      question: "Is this a fixed quote?",
      answer:
        "No. It is a directional guide that gives us a stack and timeline to start from, so our first conversation begins on the same page. A tailored proposal follows a short discovery call.",
      defaultOpen: true,
    },
    {
      id: "scope-change",
      question: "Can we change answers later?",
      answer:
        "Yes. Your selections are a starting point, not a commitment. We refine them together on the call, and the stack, timeline, and notes shift as your scope becomes clearer.",
    },
    {
      id: "scope-next",
      question: "What happens after I finish?",
      answer:
        "You get a suggested stack, timeline, and architecture notes based on your answers. Book a call to go through your selections, and after a short discovery session, we'll send a tailored proposal with team structure, timeline, and next steps.",
    },
    {
      id: "scope-technical",
      question: "Do I need technical knowledge to answer these questions?",
      answer:
        "No. The questions are about your product, your users, and your deadline, not about technology. If a choice is unclear, pick the closest option, and we'll sort out the technical details with you on the call.",
    },
    {
      id: "scope-fit",
      question: "What if my product doesn't fit any of the options?",
      answer:
        "Choose the closest match and tell us what's different on the call. Many products blend more than one type, and we shape the stack and timeline around what you are actually building.",
    },
  ],
} as const;
