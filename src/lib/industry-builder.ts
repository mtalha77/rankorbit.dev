import type { Industry } from "@/lib/industries";

/** Visual block a feature renders as inside the live product preview. */
export type WidgetKind =
  | "video"
  | "calendar"
  | "form"
  | "payments"
  | "chat"
  | "chart"
  | "table"
  | "cards"
  | "map"
  | "checklist"
  | "profile"
  | "ai";

export type BuilderFeature = {
  id: string;
  label: string;
  /** One short line shown under the label. */
  hint: string;
  widget: WidgetKind;
};

export type BuilderProduct = {
  /** Must match a label in INDUSTRY_SERVICES so the lead value is unchanged. */
  label: string;
  hint: string;
  /** Feature ids switched on when this product is picked. */
  defaults: readonly string[];
};

export type IndustryBuilder = {
  /** Short line under the industry name on the picker. */
  blurb: string;
  /** Name shown in the preview's app bar. */
  appName: string;
  products: readonly BuilderProduct[];
  features: readonly BuilderFeature[];
};

const SOMETHING_ELSE: BuilderProduct = {
  label: "Something else",
  hint: "Not on the list. Pick the features you need and tell us the rest.",
  defaults: [],
};

export const INDUSTRY_BUILDER: Record<Industry, IndustryBuilder> = {
  "Healthcare & Telehealth": {
    blurb: "Telehealth, patient portals and clinic systems",
    appName: "Your care platform",
    products: [
      {
        label: "Telehealth / video visits",
        hint: "Patients book, join a video visit and pay in one flow.",
        defaults: ["video", "booking", "intake", "payments"],
      },
      {
        label: "Patient portal & booking",
        hint: "Patients book, message their care team and see results.",
        defaults: ["booking", "messaging", "intake", "records"],
      },
      {
        label: "Clinic system (charts, billing, ops)",
        hint: "Scheduling, charts, billing and reporting for your staff.",
        defaults: ["provider", "booking", "insurance", "roles"],
      },
      SOMETHING_ELSE,
    ],
    features: [
      { id: "video", label: "Video visits", hint: "Secure calls in the browser or app", widget: "video" },
      { id: "booking", label: "Online booking", hint: "Slots, reminders, reschedules", widget: "calendar" },
      { id: "intake", label: "Intake forms", hint: "Patients fill them before the visit", widget: "form" },
      { id: "payments", label: "Payments & subscriptions", hint: "Cards, plans and receipts", widget: "payments" },
      { id: "messaging", label: "Patient messaging", hint: "Chat with the care team", widget: "chat" },
      { id: "records", label: "Results & records", hint: "Patients see what they need", widget: "profile" },
      { id: "provider", label: "Provider dashboard", hint: "Today's visits and tasks", widget: "chart" },
      { id: "insurance", label: "Insurance checks", hint: "Eligibility before the visit", widget: "table" },
      { id: "roles", label: "Roles & audit logs", hint: "Who saw and changed what", widget: "checklist" },
      { id: "ehr", label: "EHR connection", hint: "Sync with your records system", widget: "ai" },
    ],
  },
  "Hospitality & Real estate": {
    blurb: "Booking sites, guest and owner portals",
    appName: "Your property platform",
    products: [
      {
        label: "Property site & booking",
        hint: "Listings, availability and direct bookings on your own site.",
        defaults: ["listings", "calendar", "payments", "map"],
      },
      {
        label: "Guest / owner portal",
        hint: "Guests manage stays. Owners see bookings and statements.",
        defaults: ["guest", "statements", "messaging", "requests"],
      },
      {
        label: "Rebuild existing hospitality software",
        hint: "Replace a slow or limiting system without losing data.",
        defaults: ["listings", "calendar", "admin", "statements"],
      },
      SOMETHING_ELSE,
    ],
    features: [
      { id: "listings", label: "Property listings", hint: "Photos, details and filters", widget: "cards" },
      { id: "calendar", label: "Booking calendar", hint: "Live availability", widget: "calendar" },
      { id: "payments", label: "Online payments", hint: "Deposits and balances", widget: "payments" },
      { id: "map", label: "Map search", hint: "Find places by area", widget: "map" },
      { id: "guest", label: "Guest portal", hint: "Stays, check-in details", widget: "profile" },
      { id: "statements", label: "Owner statements", hint: "Income and occupancy", widget: "chart" },
      { id: "requests", label: "Maintenance requests", hint: "Report, assign, close", widget: "checklist" },
      { id: "messaging", label: "Messaging", hint: "Guests, owners and staff", widget: "chat" },
      { id: "admin", label: "Admin panel", hint: "Manage everything in one place", widget: "table" },
    ],
  },
  "Coaching Web & Apps": {
    blurb: "Booking, client portals and program apps",
    appName: "Your coaching app",
    products: [
      {
        label: "Booking & client portal",
        hint: "Clients book sessions, pay and track their plan.",
        defaults: ["sessions", "portal", "payments", "messaging"],
      },
      {
        label: "Program / course funnel",
        hint: "Sell a program, deliver lessons and follow progress.",
        defaults: ["programs", "payments", "progress", "portal"],
      },
      {
        label: "Rebuild existing coaching software",
        hint: "Move off tools that no longer fit how you coach.",
        defaults: ["sessions", "programs", "portal", "admin"],
      },
      SOMETHING_ELSE,
    ],
    features: [
      { id: "sessions", label: "Session booking", hint: "Calendar and reminders", widget: "calendar" },
      { id: "portal", label: "Client portal", hint: "Plan, notes and files", widget: "profile" },
      { id: "programs", label: "Courses & programs", hint: "Lessons clients work through", widget: "cards" },
      { id: "video", label: "Video sessions", hint: "Coach face to face online", widget: "video" },
      { id: "payments", label: "Payments & subscriptions", hint: "Packages and plans", widget: "payments" },
      { id: "progress", label: "Progress tracking", hint: "Goals and check-ins", widget: "chart" },
      { id: "messaging", label: "Messaging", hint: "Chat between sessions", widget: "chat" },
      { id: "habits", label: "Tasks & habits", hint: "Daily actions for clients", widget: "checklist" },
      { id: "admin", label: "Admin panel", hint: "Clients, coaches, content", widget: "table" },
    ],
  },
  "Custom Platforms & Marketplaces": {
    blurb: "SaaS platforms, marketplaces and internal tools",
    appName: "Your platform",
    products: [
      {
        label: "Multi-tenant SaaS platform",
        hint: "One product, many customers, each with their own data.",
        defaults: ["workspaces", "dashboard", "billing", "roles"],
      },
      {
        label: "Buyer & seller marketplace",
        hint: "Listings, checkout, payouts and reviews for two sides.",
        defaults: ["listings", "accounts", "billing", "messaging"],
      },
      {
        label: "Internal ops platform",
        hint: "Replace spreadsheets with one tool your team runs on.",
        defaults: ["dashboard", "records", "roles", "tasks"],
      },
      SOMETHING_ELSE,
    ],
    features: [
      { id: "listings", label: "Listings & search", hint: "Browse, filter, compare", widget: "cards" },
      { id: "accounts", label: "Buyer & seller accounts", hint: "Profiles and onboarding", widget: "profile" },
      { id: "billing", label: "Payments & payouts", hint: "Checkout, plans, payouts", widget: "payments" },
      { id: "messaging", label: "Messaging", hint: "Users talk inside the product", widget: "chat" },
      { id: "dashboard", label: "Analytics dashboard", hint: "The numbers that matter", widget: "chart" },
      { id: "workspaces", label: "Customer workspaces", hint: "Separate data per customer", widget: "table" },
      { id: "records", label: "Records & workflows", hint: "Your process, built in", widget: "form" },
      { id: "roles", label: "Roles & permissions", hint: "Control who can do what", widget: "checklist" },
      { id: "tasks", label: "Tasks & approvals", hint: "Assign, track, sign off", widget: "checklist" },
      { id: "ai", label: "AI assistant", hint: "Answers and automation", widget: "ai" },
    ],
  },
  "Something Else": {
    blurb: "Tell us the idea and we will shape it",
    appName: "Your product",
    products: [
      {
        label: "A new MVP or SaaS platform",
        hint: "A first version you can put in front of users.",
        defaults: ["accounts", "dashboard", "payments"],
      },
      {
        label: "Replace spreadsheets & tools",
        hint: "One system in place of the tools you stitch together.",
        defaults: ["records", "dashboard", "roles"],
      },
      {
        label: "Scale existing software",
        hint: "Make what you have faster, safer and easier to extend.",
        defaults: ["dashboard", "roles", "integrations"],
      },
      SOMETHING_ELSE,
    ],
    features: [
      { id: "accounts", label: "User accounts", hint: "Sign up, sign in, profiles", widget: "profile" },
      { id: "dashboard", label: "Dashboard", hint: "Key numbers at a glance", widget: "chart" },
      { id: "payments", label: "Payments", hint: "Cards and subscriptions", widget: "payments" },
      { id: "booking", label: "Booking", hint: "Calendar and reminders", widget: "calendar" },
      { id: "messaging", label: "Messaging", hint: "Chat and notifications", widget: "chat" },
      { id: "records", label: "Records & workflows", hint: "Your process, built in", widget: "form" },
      { id: "roles", label: "Roles & permissions", hint: "Control who can do what", widget: "checklist" },
      { id: "integrations", label: "Integrations", hint: "Connect the tools you use", widget: "table" },
      { id: "ai", label: "AI features", hint: "Answers and automation", widget: "ai" },
    ],
  },
};

export function builderFor(industry: string): IndustryBuilder | null {
  return (INDUSTRY_BUILDER as Record<string, IndustryBuilder>)[industry] ?? null;
}

/** Plain-text line added to the lead's project notes so sales sees the picks. */
export function featureSummary(industry: string, ids: readonly string[]): string {
  const builder = builderFor(industry);
  if (!builder || ids.length === 0) return "";
  const labels = builder.features.filter((f) => ids.includes(f.id)).map((f) => f.label);
  return labels.length ? `Features picked: ${labels.join(", ")}.` : "";
}
