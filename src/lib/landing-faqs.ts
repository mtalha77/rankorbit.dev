/** FAQ content for the landing pages. Plain data so server pages can build FAQ schema from it. */
export const STARTING_PRICE_LINE = "Projects typically start at $5,000. ";

export const LANDING_FAQ_TABS = [
  {
    id: "before",
    label: "Before you start",
    items: [
      {
        q: "What does it cost to build custom software with Rank Orbit Dev?",
        a: "Discovery is a fixed price, so you know what the plan, prototype, and scope cost before you commit to the build. The build then runs month to month with a senior squad. We share exact numbers on the first call, once we understand what you are building.",
      },
      {
        q: "Do I need to commit long-term?",
        a: "No. After discovery, the build is month to month. You can pause anytime.",
      },
      {
        q: "How quickly can we get started?",
        a: "Book a call and we can scope the project this week. Discovery comes first, then a clickable prototype, then the build.",
      },
      {
        q: "Do I need to know exactly what I want built?",
        a: "No. Bring the problem, the process, or the product idea. We map the users and workflows and shape the right first version with you.",
      },
      {
        q: "Can’t AI build software faster and cheaper now?",
        a: "AI is part of how the squad works. It does not replace the product decisions, design, QA, or the people accountable for what ships. You still get software you can run, own, and change.",
      },
    ],
  },
  {
    id: "together",
    label: "Working together",
    items: [
      {
        q: "Who will actually work on my project?",
        a: "A managed senior squad: product, design, engineering, QA, and DevOps. One team, not a rotating bench you have to manage.",
      },
      {
        q: "How much of my time will this take each week?",
        a: "Around 1–2 hours a week. That time goes to decisions, reviews, and feedback.",
      },
      {
        q: "What happens before development starts?",
        a: "We lock a clear scope and a clickable prototype. You see the product working and approve it before production code starts.",
      },
      {
        q: "How involved am I during the build?",
        a: "You review working software in stages. The squad handles the day-to-day product, design, and engineering.",
      },
      {
        q: "Can the scope change once we start?",
        a: "Yes. Because the build is month to month, priorities can change without rewriting a fixed-bid contract.",
      },
      {
        q: "What happens after we launch?",
        a: "The same team can keep improving it. The product is already in your cloud and your repositories.",
      },
    ],
  },
  {
    id: "ownership",
    label: "Ownership & security",
    items: [
      {
        q: "Who owns the code and intellectual property?",
        a: "You do, from day one. The code and the IP are yours.",
      },
      {
        q: "Where is the code stored?",
        a: "In your repositories. The product runs in your cloud.",
      },
      {
        q: "Can another team work on the software later?",
        a: "Yes. You hold the code and the repos, so another team can continue the work.",
      },
      {
        q: "How do you handle security and access?",
        a: "We work inside your accounts, repos, and cloud. Access stays limited to the people on your squad, and your team keeps ownership of those accounts.",
      },
      {
        q: "Can you work with our existing systems and infrastructure?",
        a: "Yes. We design around the tools, data, and systems you already use.",
      },
      {
        q: "What happens if we decide to stop working together?",
        a: "You can pause or stop. The code, IP, and environments stay with you.",
      },
    ],
  },
];

/** Flat question/answer list for FAQPage schema. */
export function landingFaqItems({ startingPrice = false }: { startingPrice?: boolean } = {}) {
  return LANDING_FAQ_TABS.flatMap((tab) =>
    tab.items.map((item) => ({
      question: item.q,
      answer:
        startingPrice && item.q.startsWith("What does it cost to build custom software")
          ? STARTING_PRICE_LINE + item.a
          : item.a,
    })),
  );
}
