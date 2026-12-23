import {
  PLATFORM_LABELS,
  SCALE_LABELS,
  STACK_CATS,
  TYPE_LABELS,
  buildArchNotes,
  buildStack,
  buildTimeline,
  hasMobileApp,
  type BuildType,
  type ConfigState,
  type Feature,
  type StackResult,
  type Timeline,
} from "./logic";

const TL_LABELS: Record<Timeline, string> = {
  asap: "As soon as possible (under 6 weeks)",
  normal: "2 to 3 months",
  comfortable: "3 to 6 months",
  flexible: "Flexible",
};

/**
 * Everything the scope studio shows as "your plan", computed in one place so the page,
 * the email to the visitor and the note to our team can never disagree.
 */

/**
 * The features that make sense for each product type, in that product's own words.
 * Ids stay the shared ones from logic.ts, so the estimate and stack logic is unchanged.
 */
export const FEATS_BY_TYPE: Record<BuildType, readonly (readonly [Feature, string])[]> = {
  saas: [
    ["auth", "Sign-in & roles"],
    ["payments", "Subscriptions & billing"],
    ["admin", "Admin panel"],
    ["analytics", "Dashboards & reports"],
    ["multitenant", "Team workspaces"],
    ["integrations", "Integrations"],
    ["notifications", "Notifications"],
    ["search", "Search & filters"],
    ["files", "File imports"],
    ["chat", "In-app chat"],
    ["ai_feat", "AI features"],
    ["realtime", "Live updates"],
    ["mobile_feat", "Mobile app"],
  ],
  marketplace: [
    ["auth", "Buyer & seller accounts"],
    ["search", "Search & filters"],
    ["payments", "Payments & payouts"],
    ["booking", "Booking & orders"],
    ["chat", "Buyer-seller chat"],
    ["maps", "Map search"],
    ["admin", "Admin & moderation"],
    ["notifications", "Notifications"],
    ["analytics", "Seller dashboard"],
    ["files", "Photo uploads"],
    ["ai_feat", "AI matching"],
    ["mobile_feat", "Mobile app"],
  ],
  ecom: [
    ["payments", "Cart & checkout"],
    ["search", "Catalog search"],
    ["admin", "Orders & inventory"],
    ["auth", "Customer accounts"],
    ["notifications", "Order updates"],
    ["analytics", "Sales analytics"],
    ["integrations", "Shipping & tax tools"],
    ["ai_feat", "AI recommendations"],
    ["chat", "Support chat"],
    ["mobile_feat", "Mobile app"],
  ],
  mobile: [
    ["auth", "Sign-in & profiles"],
    ["notifications", "Push notifications"],
    ["payments", "In-app payments"],
    ["chat", "Chat"],
    ["booking", "Booking"],
    ["maps", "Maps & location"],
    ["video", "Video calls"],
    ["search", "Search"],
    ["files", "Camera & uploads"],
    ["ai_feat", "AI assistant"],
    ["realtime", "Live updates"],
    ["analytics", "Usage analytics"],
    ["admin", "Admin dashboard"],
  ],
  ai: [
    ["auth", "Sign-in & accounts"],
    ["files", "Document upload"],
    ["search", "Answers with sources"],
    ["realtime", "Streaming answers"],
    ["integrations", "Connect your tools"],
    ["analytics", "Usage analytics"],
    ["payments", "Usage billing"],
    ["multitenant", "Team workspaces"],
    ["admin", "Admin & prompt controls"],
    ["mobile_feat", "Mobile app"],
  ],
  automation: [
    ["integrations", "Connect your systems"],
    ["notifications", "Alerts"],
    ["admin", "Run history"],
    ["files", "File handling"],
    ["ai_feat", "AI steps"],
    ["realtime", "Instant triggers"],
    ["analytics", "Reports"],
    ["auth", "Team access"],
  ],
  api: [
    ["auth", "API keys & auth"],
    ["integrations", "Webhooks"],
    ["analytics", "Usage analytics"],
    ["payments", "Usage billing"],
    ["admin", "Developer dashboard"],
    ["realtime", "Live event stream"],
    ["files", "File endpoints"],
    ["search", "Search endpoint"],
  ],
  desktop: [
    ["auth", "Sign-in & licensing"],
    ["files", "Local files"],
    ["search", "Find in files"],
    ["integrations", "Cloud sync"],
    ["notifications", "System notifications"],
    ["ai_feat", "AI tools"],
    ["analytics", "Charts & reports"],
    ["payments", "Paid licenses"],
  ],
  portfolio: [
    ["search", "Project filters"],
    ["booking", "Book a call"],
    ["admin", "Content editor"],
    ["analytics", "Visitor analytics"],
    ["chat", "Live chat"],
    ["maps", "Location map"],
    ["payments", "Sell online"],
  ],
};

/** Features a first release of each product type usually cannot ship without. */
export const CORE: Record<BuildType, readonly Feature[]> = {
  saas: ["auth", "payments", "admin"],
  mobile: ["auth", "notifications"],
  marketplace: ["auth", "search", "payments", "admin"],
  ai: ["auth", "files", "search"],
  ecom: ["payments", "search", "admin"],
  automation: ["integrations", "admin", "notifications"],
  api: ["auth", "integrations"],
  desktop: ["auth", "files"],
  portfolio: ["search", "booking"],
};

/** Plain-language names for the build stages that logic.ts returns. */
export const PHASE_LABEL: Record<string, string> = {
  "Architecture, design system, repo setup": "Scope, design and setup",
  "Auth, user management, onboarding flow": "Sign-in, accounts and onboarding",
  "Stripe integration, webhook handlers": "Payments",
  "Core product feature build": "Core features",
  "QA, performance testing, deployment, handoff": "Testing, launch and handover",
};


export function featureLabel(type: BuildType, feat: Feature) {
  return FEATS_BY_TYPE[type].find(([id]) => id === feat)?.[1] ?? feat;
}

export type ScopePlan = ReturnType<typeof buildPlan>;

/** Returns null until a product type is picked. */
export function buildPlan(state: ConfigState) {
  if (!state.type) return null;
  const type = state.type;
  const timeline = buildTimeline(state);
  const arch = buildArchNotes(state);
  const core = CORE[type];
  // Launch first: the essentials for this product type, topped up to four in the order picked.
  const first = state.feats.filter((f) => core.includes(f));
  for (const f of state.feats) {
    if (first.length >= 4) break;
    if (!first.includes(f)) first.push(f);
  }
  let later = state.feats.filter((f) => !first.includes(f));
  let firstWeeks = buildTimeline({ ...state, feats: first }).w;
  // A split only helps when it saves real time. Otherwise everything ships in one launch.
  if (timeline.w - firstWeeks < 2) {
    first.push(...later);
    later = [];
    firstWeeks = timeline.w;
  }
  return { type, timeline, arch, first, later, firstWeeks, stack: buildStack(state) };
}

/** Plain-text version of the plan, used for copy, email and the CRM note. */
/** `withStack: false` keeps the text about the product only (used in emails to visitors). */
export function planText(state: ConfigState, withStack = true) {
  const plan = buildPlan(state);
  if (!plan) return "";
  const label = (f: Feature) => featureLabel(plan.type, f);
  const lines: string[] = [];
  lines.push(`Product: ${TYPE_LABELS[plan.type]}`);
  if (hasMobileApp(state)) lines.push(`Phone platforms: ${PLATFORM_LABELS[state.platform ?? "both"]}`);
  if (state.scale) lines.push(`Users at launch: ${SCALE_LABELS[state.scale]}`);
  if (state.tl) lines.push(`Timeline wanted: ${TL_LABELS[state.tl]}`);
  lines.push(`Estimate: about ${plan.timeline.w} weeks with 2 dedicated developers`);
  lines.push("");
  lines.push(`Launch first${plan.later.length ? ` (about ${plan.firstWeeks} weeks)` : ""}:`);
  for (const f of plan.first) lines.push(`- ${label(f)}`);
  if (plan.later.length) {
    lines.push("");
    lines.push("Add after launch:");
    for (const f of plan.later) lines.push(`- ${label(f)}`);
  }
  lines.push("");
  lines.push("Stages:");
  for (const phase of plan.timeline.phases) lines.push(`- ${phase.r}: ${PHASE_LABEL[phase.l] ?? phase.l}`);
  if (withStack) {
    lines.push("");
    lines.push("Recommended tech stack:");
    for (const key of Object.keys(plan.stack) as (keyof StackResult)[]) {
      const item = plan.stack[key];
      if (item) lines.push(`- ${STACK_CATS[key]}: ${item.v}`);
    }
    if (plan.arch.warnings[0]) {
      lines.push("");
      lines.push(`Decide early: ${plan.arch.warnings[0]}`);
    }
  }
  return lines.join("\n");
}
