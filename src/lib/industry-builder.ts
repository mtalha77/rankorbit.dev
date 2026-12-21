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

const f = (id: string, label: string, hint: string, widget: WidgetKind): BuilderFeature => ({ id, label, hint, widget });
const p = (label: string, hint: string, defaults: readonly string[]): BuilderProduct => ({ label, hint, defaults });

export const INDUSTRY_BUILDER: Record<Industry, IndustryBuilder> = {
  "Healthcare & Telehealth": {
    blurb: "Telehealth brands, patient portals and clinic systems",
    appName: "Your care platform",
    products: [
      p("Online clinic & subscription care", "A telehealth brand that sells care online: quiz, provider review, prescription, shipping and refills.", ["quiz", "review", "erx", "pharmacy", "subscriptions", "checkout"]),
      p("Telehealth / video visits", "Patients book, join a video visit and pay in one flow.", ["video", "booking", "intake", "payments"]),
      p("Patient portal & booking", "Patients book, message their care team and see results.", ["booking", "messaging", "intake", "records"]),
      p("Clinic system (charts, billing, ops)", "Scheduling, charts, billing and reporting for your staff.", ["provider", "booking", "insurance", "roles"]),
      p("Healthcare membership platform", "Members sign up, pick a plan and get visits and referrals.", ["subscriptions", "video", "referrals", "analytics"]),
      p("Multi-location healthcare SaaS", "One platform for many organizations and locations.", ["tenants", "insurance", "roles", "admin"]),
      p("AI for healthcare teams", "Intake summaries, documentation help and compliance checks.", ["ai", "intake", "provider", "roles"]),
      SOMETHING_ELSE,
    ],
    features: [
      f("quiz", "Eligibility quiz & funnel", "Patients qualify before checkout", "form"),
      f("review", "Provider review queue", "Clinicians approve without a call", "checklist"),
      f("video", "Video visits", "Secure calls in the browser or app", "video"),
      f("booking", "Online booking", "Slots, reminders, reschedules", "calendar"),
      f("intake", "Intake forms", "Patients fill them before the visit", "form"),
      f("erx", "e-Prescribing", "Send prescriptions to a pharmacy", "checklist"),
      f("pharmacy", "Pharmacy & shipping", "Orders, tracking, fulfilment", "table"),
      f("subscriptions", "Subscriptions & refills", "Plans, renewals, pauses", "payments"),
      f("payments", "Payments", "Cards, receipts, refunds", "payments"),
      f("checkout", "Marketing pages & checkout", "Landing pages that convert", "cards"),
      f("messaging", "Patient messaging", "Chat with the care team", "chat"),
      f("records", "Results & records", "Patients see what they need", "profile"),
      f("labs", "Lab orders & results", "Order tests, share results", "table"),
      f("provider", "Provider dashboard", "Today's visits and tasks", "chart"),
      f("insurance", "Insurance checks", "Eligibility before the visit", "table"),
      f("referrals", "Referrals", "Send and track referrals", "checklist"),
      f("roles", "Roles & audit logs", "Who saw and changed what", "checklist"),
      f("admin", "Admin dashboard", "Orders, patients, staff", "table"),
      f("analytics", "Analytics & attribution", "Funnels, revenue, retention", "chart"),
      f("reminders", "Reminders & notifications", "Email, SMS and push", "chat"),
      f("tenants", "Multiple clinics or brands", "Separate data per organization", "table"),
      f("ehr", "EHR connection", "Sync with your records system", "ai"),
      f("ai", "AI intake & notes", "Summaries and documentation help", "ai"),
      f("mobile", "Patient mobile app", "iOS and Android", "profile"),
    ],
  },
  "Hospitality & Real estate": {
    blurb: "Booking sites, guest and owner portals",
    appName: "Your property platform",
    products: [
      p("Property site & booking", "Listings, availability and direct bookings on your own site.", ["listings", "calendar", "payments", "map"]),
      p("Guest / owner portal", "Guests manage stays. Owners see bookings and statements.", ["guest", "statements", "messaging", "requests"]),
      p("Property management system", "Units, leases, rent and maintenance in one place.", ["units", "leases", "payments", "requests"]),
      p("Real estate listings platform", "Agents list, buyers search and enquire.", ["listings", "map", "leads", "agents"]),
      p("Restaurant or venue ordering", "Menus, reservations and online orders.", ["menu", "calendar", "payments", "admin"]),
      p("Rebuild existing hospitality software", "Replace a slow or limiting system without losing data.", ["listings", "calendar", "admin", "statements"]),
      SOMETHING_ELSE,
    ],
    features: [
      f("listings", "Property listings", "Photos, details and filters", "cards"),
      f("calendar", "Booking calendar", "Live availability", "calendar"),
      f("payments", "Online payments", "Deposits, rent, balances", "payments"),
      f("map", "Map search", "Find places by area", "map"),
      f("guest", "Guest portal", "Stays, check-in details", "profile"),
      f("statements", "Owner statements", "Income and occupancy", "chart"),
      f("units", "Units & inventory", "Every unit and its status", "table"),
      f("leases", "Leases & documents", "Sign and store online", "form"),
      f("requests", "Maintenance requests", "Report, assign, close", "checklist"),
      f("leads", "Enquiries & leads", "Capture and follow up", "table"),
      f("agents", "Agent profiles", "Listings by agent", "profile"),
      f("menu", "Menu & ordering", "Browse, order, pay", "cards"),
      f("pricing", "Seasonal pricing rules", "Rates by date and demand", "chart"),
      f("channels", "Channel sync", "Keep other booking sites in step", "ai"),
      f("reviews", "Reviews", "Collect and show feedback", "chat"),
      f("messaging", "Messaging", "Guests, owners and staff", "chat"),
      f("admin", "Admin panel", "Manage everything in one place", "table"),
      f("mobile", "Mobile app", "iOS and Android", "profile"),
    ],
  },
  "Coaching Web & Apps": {
    blurb: "Booking, client portals and program apps",
    appName: "Your coaching app",
    products: [
      p("Booking & client portal", "Clients book sessions, pay and track their plan.", ["sessions", "portal", "payments", "messaging"]),
      p("Program / course funnel", "Sell a program, deliver lessons and follow progress.", ["programs", "payments", "progress", "portal"]),
      p("Coaching mobile app", "Your brand in the app stores, with plans and check-ins.", ["mobile", "habits", "progress", "messaging"]),
      p("Fitness or nutrition app", "Workouts, meal plans and tracking for clients.", ["plans", "progress", "habits", "mobile"]),
      p("Community & membership", "Members join, learn and talk to each other.", ["community", "programs", "payments", "live"]),
      p("Rebuild existing coaching software", "Move off tools that no longer fit how you coach.", ["sessions", "programs", "portal", "admin"]),
      SOMETHING_ELSE,
    ],
    features: [
      f("sessions", "Session booking", "Calendar and reminders", "calendar"),
      f("portal", "Client portal", "Plan, notes and files", "profile"),
      f("programs", "Courses & programs", "Lessons clients work through", "cards"),
      f("video", "Video sessions", "Coach face to face online", "video"),
      f("live", "Live group classes", "Many clients in one session", "video"),
      f("payments", "Payments & subscriptions", "Packages and plans", "payments"),
      f("progress", "Progress tracking", "Goals and check-ins", "chart"),
      f("plans", "Workout & meal plans", "Built per client", "table"),
      f("habits", "Tasks & habits", "Daily actions for clients", "checklist"),
      f("messaging", "Messaging", "Chat between sessions", "chat"),
      f("community", "Community feed", "Posts, comments, groups", "chat"),
      f("forms", "Onboarding forms", "Know the client before day one", "form"),
      f("content", "Content library", "Videos, guides, downloads", "cards"),
      f("reminders", "Reminders & notifications", "Email and push", "chat"),
      f("ai", "AI coach assistant", "Answers between sessions", "ai"),
      f("admin", "Admin panel", "Clients, coaches, content", "table"),
      f("mobile", "Mobile app", "iOS and Android", "profile"),
    ],
  },
  "Custom Platforms & Marketplaces": {
    blurb: "SaaS platforms, marketplaces and internal tools",
    appName: "Your platform",
    products: [
      p("Multi-tenant SaaS platform", "One product, many customers, each with their own data.", ["workspaces", "dashboard", "billing", "roles"]),
      p("Buyer & seller marketplace", "Listings, checkout, payouts and reviews for two sides.", ["listings", "accounts", "billing", "messaging"]),
      p("Service or booking marketplace", "Customers book providers. You take a cut.", ["listings", "booking", "billing", "reviews"]),
      p("Internal ops platform", "Replace spreadsheets with one tool your team runs on.", ["dashboard", "records", "roles", "tasks"]),
      p("Custom CRM", "Leads, deals and follow-ups shaped around your sales process.", ["crm", "tasks", "dashboard", "integrations"]),
      p("Client portal", "Customers log in to see orders, files and status.", ["accounts", "records", "files", "messaging"]),
      p("AI product or agent", "An AI feature or assistant with guardrails and logging.", ["ai", "dashboard", "roles", "integrations"]),
      SOMETHING_ELSE,
    ],
    features: [
      f("listings", "Listings & search", "Browse, filter, compare", "cards"),
      f("accounts", "User accounts & onboarding", "Profiles and verification", "profile"),
      f("billing", "Payments & payouts", "Checkout, plans, payouts", "payments"),
      f("booking", "Booking & scheduling", "Calendar and reminders", "calendar"),
      f("reviews", "Ratings & reviews", "Trust between both sides", "chat"),
      f("messaging", "Messaging", "Users talk inside the product", "chat"),
      f("dashboard", "Analytics dashboard", "The numbers that matter", "chart"),
      f("workspaces", "Customer workspaces", "Separate data per customer", "table"),
      f("records", "Records & workflows", "Your process, built in", "form"),
      f("crm", "Leads & pipeline", "Stages, owners, follow-ups", "table"),
      f("roles", "Roles & permissions", "Control who can do what", "checklist"),
      f("tasks", "Tasks & approvals", "Assign, track, sign off", "checklist"),
      f("files", "Files & documents", "Upload, share, sign", "form"),
      f("map", "Maps & location", "Nearby results and tracking", "map"),
      f("notifications", "Notifications", "Email, SMS and push", "chat"),
      f("integrations", "Integrations & API", "Connect the tools you use", "table"),
      f("admin", "Admin panel", "Users, content, disputes", "table"),
      f("ai", "AI assistant", "Answers and automation", "ai"),
      f("mobile", "Mobile app", "iOS and Android", "profile"),
    ],
  },
  "Something Else": {
    blurb: "Tell us the idea and we will shape it",
    appName: "Your product",
    products: [
      p("A new MVP or SaaS platform", "A first version you can put in front of users.", ["accounts", "dashboard", "payments"]),
      p("Mobile app", "iOS and Android from one codebase.", ["mobile", "accounts", "notifications"]),
      p("Replace spreadsheets & tools", "One system in place of the tools you stitch together.", ["records", "dashboard", "roles"]),
      p("AI product or feature", "An assistant or automation built into your product.", ["ai", "accounts", "dashboard"]),
      p("Scale existing software", "Make what you have faster, safer and easier to extend.", ["dashboard", "roles", "integrations"]),
      p("Fix an app built with AI tools", "Make a generated app safe and ready to launch.", ["roles", "accounts", "admin"]),
      SOMETHING_ELSE,
    ],
    features: [
      f("accounts", "User accounts", "Sign up, sign in, profiles", "profile"),
      f("dashboard", "Dashboard", "Key numbers at a glance", "chart"),
      f("payments", "Payments", "Cards and subscriptions", "payments"),
      f("booking", "Booking", "Calendar and reminders", "calendar"),
      f("messaging", "Messaging", "Chat between users", "chat"),
      f("notifications", "Notifications", "Email, SMS and push", "chat"),
      f("records", "Records & workflows", "Your process, built in", "form"),
      f("files", "Files & documents", "Upload, share, sign", "form"),
      f("search", "Search & filters", "Find anything fast", "cards"),
      f("map", "Maps & location", "Nearby results and tracking", "map"),
      f("video", "Video calls", "Talk inside the product", "video"),
      f("roles", "Roles & permissions", "Control who can do what", "checklist"),
      f("admin", "Admin panel", "Manage users and content", "table"),
      f("integrations", "Integrations", "Connect the tools you use", "table"),
      f("ai", "AI features", "Answers and automation", "ai"),
      f("mobile", "Mobile app", "iOS and Android", "profile"),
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
