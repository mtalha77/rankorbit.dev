export type BuildType =
  | "saas"
  | "mobile"
  | "marketplace"
  | "ai"
  | "api"
  | "ecom"
  | "desktop"
  | "automation"
  | "portfolio";
export type Feature =
  | "auth"
  | "payments"
  | "realtime"
  | "ai_feat"
  | "mobile_feat"
  | "multitenant"
  | "files"
  | "analytics"
  | "admin"
  | "search"
  | "chat"
  | "integrations"
  | "booking"
  | "video"
  | "notifications"
  | "maps";
export type Scale = "pilot" | "mvp" | "early" | "growth" | "scale";
export type Timeline = "asap" | "normal" | "comfortable" | "flexible";

/** Which phones a mobile app targets. Only read when the product includes a mobile app. */
export type Platform = "both" | "ios" | "android";

export type ConfigState = {
  type: BuildType | null;
  feats: Feature[];
  scale: Scale | null;
  tl: Timeline | null;
  platform?: Platform;
};

export const PLATFORM_LABELS: Record<Platform, string> = {
  both: "iOS and Android",
  ios: "iOS only",
  android: "Android only",
};

/** True when the plan includes a phone app, either as the product or as an add-on. */
export function hasMobileApp(S: ConfigState) {
  return S.type === "mobile" || S.feats.includes("mobile_feat");
}

export type StackItem = { v: string; w: string };
export type StackResult = Partial<
  Record<
    | "frontend"
    | "mobile"
    | "backend"
    | "database"
    | "auth"
    | "payments"
    | "realtime"
    | "ai"
    | "search"
    | "messaging"
    | "video"
    | "maps"
    | "notifications"
    | "storage"
    | "analytics"
    | "hosting"
    | "release"
    | "quality",
    StackItem
  >
>;

export type Phase = { r: string; l: string };

export const TYPE_LABELS: Record<BuildType, string> = {
  saas: "SaaS platform",
  mobile: "Mobile app",
  marketplace: "Marketplace",
  ai: "AI product",
  api: "API / backend",
  ecom: "E-commerce",
  desktop: "Desktop app",
  automation: "Automation / workflow",
  portfolio: "Portfolio",
};

export const SCALE_LABELS: Record<Scale, string> = {
  pilot: "Pilot / Private beta",
  mvp: "MVP",
  early: "Early traction",
  growth: "Growth",
  scale: "Scale",
};

export const STACK_CATS: Record<keyof StackResult, string> = {
  frontend: "Frontend",
  mobile: "Mobile app",
  backend: "Backend",
  database: "Database",
  auth: "Sign-in",
  payments: "Payments",
  realtime: "Real-time",
  ai: "AI layer",
  search: "Search",
  messaging: "Chat",
  video: "Video calls",
  maps: "Maps",
  notifications: "Notifications",
  storage: "File storage",
  analytics: "Analytics",
  hosting: "Hosting",
  release: "App stores",
  quality: "Testing and monitoring",
};

/** The phone app layer, picked from the platforms the visitor chose. */
function mobileStack(platform: Platform): StackItem {
  if (platform === "ios") {
    return {
      v: "Swift + SwiftUI",
      w: "Apple's native tools. Best fit when the app is iPhone only and leans on Apple features such as HealthKit, Apple Pay or widgets.",
    };
  }
  if (platform === "android") {
    return {
      v: "Kotlin + Jetpack Compose",
      w: "Google's native tools. Best fit when the app is Android only and needs deep device access or runs on a wide range of phones.",
    };
  }
  return {
    v: "React Native (Expo) or Flutter",
    w: "One codebase ships to both the App Store and Google Play, so both platforms launch together and stay in step. We pick between the two on the call, based on your team and the features you need.",
  };
}

export function buildStack(S: ConfigState): StackResult {
  const t = S.type;
  const f = S.feats;
  const sc = S.scale;
  const r: StackResult = {};
  const isAI = t === "ai" || f.includes("ai_feat");
  const isMob = t === "mobile" || f.includes("mobile_feat");
  const isMkt = t === "marketplace";
  const isEcom = t === "ecom";
  const isDesktop = t === "desktop";
  const isAutomation = t === "automation";
  const isPortfolio = t === "portfolio";

  if (isMob) r.mobile = mobileStack(S.platform ?? "both");

  if (t === "mobile") {
    // A phone app has no web frontend unless the team needs an admin dashboard.
    if (f.includes("admin")) {
      r.frontend = {
        v: "Next.js admin dashboard",
        w: "A web dashboard for your team to manage users, content and orders. Customers only ever see the phone app.",
      };
    }
  } else if (isDesktop) {
    r.frontend = {
      v: "Electron + React",
      w: "Web tech packaged as a native desktop app for Windows, macOS, and Linux. Fast UI iteration with access to OS-level APIs when needed.",
    };
  } else if (isAutomation) {
    r.frontend = {
      v: "Next.js admin + workflow UI",
      w: "A lightweight dashboard to trigger, monitor, and debug workflows. Keeps operators in control without shipping a full product UI.",
    };
  } else if (isPortfolio) {
    r.frontend = {
      v: "Next.js (static-friendly)",
      w: "Fast marketing/portfolio site with strong SEO and image performance. Ideal for case studies, project grids, and contact flows.",
    };
  } else if (isAI) {
    r.frontend = {
      v: "Next.js (App Router)",
      w: "Server components handle streaming AI responses natively. Edge runtime keeps latency low for LLM calls.",
    };
  } else if (isEcom) {
    r.frontend = {
      v: "Next.js + Shopify Storefront API",
      w: "Headless commerce gives full design control while Shopify handles catalog, checkout, and payments.",
    };
  } else {
    r.frontend = {
      v: "Next.js (App Router)",
      w: "TypeScript-first, SSR built in, API routes co-located. Ships fast and scales to 100k+ without re-architecture.",
    };
  }

  if (isAI) {
    r.backend = {
      v: "FastAPI (Python)",
      w: "Python is native to the ML ecosystem. FastAPI is async with performance close to Node, while keeping access to LangChain, embeddings, and vector stores.",
    };
  } else if (isAutomation) {
    r.backend = {
      v: "Node.js + queue workers",
      w: "Background jobs, retries, and scheduled runs. Separates trigger UI from long-running workflow execution so failures stay recoverable.",
    };
  } else if (isPortfolio) {
    r.backend = {
      v: "Next.js API routes (minimal)",
      w: "Contact forms and light CMS hooks only. Keeps the portfolio mostly static so hosting stays cheap and fast.",
    };
  } else if (isDesktop) {
    r.backend = {
      v: "Local Node / optional cloud API",
      w: "Core logic can run in-process with the desktop app. Add a small cloud API only when sync, billing, or multi-device access is required.",
    };
  } else {
    r.backend = {
      v: "Node.js + tRPC",
      w: "Full type safety between frontend and backend. No separate API schema to maintain. Ideal for fast iteration with a small team.",
    };
  }

  if (isPortfolio) {
    r.database = {
      v: "Optional headless CMS / MDX",
      w: "Content-first portfolio sites often skip a full database. Use MDX or a headless CMS until you need user accounts or dynamic data.",
    };
  } else if (sc === "scale" || sc === "growth") {
    r.database = {
      v: "PostgreSQL + Redis",
      w: "Postgres handles relational data with RLS for multi-tenancy. Redis caches hot paths and handles rate limiting under high concurrency.",
    };
  } else if (isAI) {
    r.database = {
      v: "PostgreSQL + pgvector",
      w: "pgvector turns your Postgres instance into a vector store. Avoids running a separate Pinecone service at MVP and early-traction scale.",
    };
  } else if (isAutomation) {
    r.database = {
      v: "PostgreSQL + Redis (jobs)",
      w: "Postgres stores workflow definitions and run history. Redis (or a queue broker) handles job locks, delays, and retry state.",
    };
  } else {
    r.database = {
      v: "PostgreSQL (Supabase)",
      w: "Managed Postgres with built-in auth, realtime, and storage. Eliminates 3 separate services at MVP stage.",
    };
  }

  if (f.includes("auth")) {
    if (f.includes("multitenant")) {
      r.auth = {
        v: "Clerk (Orgs)",
        w: "Clerk's Organizations API handles multi-tenant workspaces, invitation flows, and RBAC out of the box. Saves 3–4 weeks of auth development.",
      };
    } else {
      r.auth = {
        v: "Clerk",
        w: "Handles OAuth, magic links, MFA, and session management. Drop-in React components. Lets the team focus on product, not auth plumbing.",
      };
    }
  }

  if (f.includes("payments")) {
    r.payments = {
      v: isMkt ? "Stripe Connect" : "Stripe Billing",
      w: isMkt
        ? "Stripe Connect handles split payments, payouts to sellers, and platform fees. The standard choice for marketplace payment flows."
        : "Handles subscriptions, proration, invoicing, and dunning automatically. Integrates with webhooks for lifecycle events.",
    };
  }

  if (f.includes("realtime")) {
    r.realtime = {
      v: sc === "scale" ? "Ably" : "Supabase Realtime",
      w:
        sc === "scale"
          ? "Ably is purpose-built for real-time at scale. Handles connection fallback, presence, and guaranteed message delivery under millions of connections."
          : "Postgres-native realtime via logical replication. No additional service needed if you are already on Supabase.",
    };
  }

  if (isAI) {
    r.ai = {
      v: "LLM API (OpenAI or Anthropic) + LangChain",
      w: "A hosted foundation model for answers, LangChain for retrieval, agents and memory, and tracing so answer quality can be measured in production.",
    };
  }

  if (f.includes("files")) {
    r.storage = {
      v: "AWS S3 + CloudFront",
      w: "S3 for durable storage, CloudFront CDN for fast global delivery. Pre-signed URLs keep files private without proxying through your server.",
    };
  }

  if (isDesktop) {
    r.hosting = {
      v: "Desktop installers + optional cloud",
      w: "Ship signed installers per OS. Use a small cloud backend only for updates, auth, or sync — most of the app stays local.",
    };
  } else if (isAutomation) {
    r.hosting = {
      v: sc === "scale" ? "AWS (workers + RDS)" : "Railway / Render workers",
      w:
        sc === "scale"
          ? "Dedicated worker fleets with autoscaling and durable job storage. Isolates long-running workflows from the UI."
          : "Managed containers for API + workers. Enough for MVP through early traction without ops overhead.",
    };
  } else {
    r.hosting = {
      v: sc === "scale" ? "AWS (ECS + RDS)" : "Vercel + Railway",
      w:
        sc === "scale"
          ? "Container-based deployment with auto-scaling. RDS Multi-AZ for database HA."
          : "Zero-config deployments, preview environments, and managed Postgres. Right-sized for MVP through early traction.",
    };
  }

  if (f.includes("search") && !isPortfolio) {
    r.search = {
      v: sc === "scale" || sc === "growth" ? "Typesense or Algolia" : "Postgres full-text search",
      w:
        sc === "scale" || sc === "growth"
          ? "A dedicated search engine keeps results instant with typo tolerance and filters across large catalogs."
          : "Built into the database you already run. Fast enough for early catalogs, with a clear upgrade path to a search engine later.",
    };
  }

  if (f.includes("chat")) {
    r.messaging = {
      v: sc === "scale" ? "Stream Chat" : "Supabase Realtime chat",
      w:
        sc === "scale"
          ? "A managed chat service with typing indicators, read receipts and moderation, built for very large audiences."
          : "Messages stored in your own database with live delivery. No extra vendor until volume demands one.",
    };
  }

  if (f.includes("video")) {
    r.video = {
      v: "Twilio Video or Daily",
      w: "Managed video rooms with recording and waiting rooms. For healthcare visits we use a provider plan that includes a BAA.",
    };
  }

  if (f.includes("maps")) {
    r.maps = {
      v: "Mapbox or Google Maps Platform",
      w: "Map display, address search and distance calculations. We choose on pricing for your expected map loads.",
    };
  }

  if (f.includes("notifications")) {
    r.notifications = {
      v: isMob ? "Push (APNs and FCM) + email + SMS" : "Email (Resend) + SMS (Twilio)",
      w: isMob
        ? "Native push through Apple and Google, with email and SMS as fallbacks so important alerts are not missed."
        : "Transactional email and text messages with delivery tracking, sent from templates your team can edit.",
    };
  }

  if (f.includes("analytics")) {
    r.analytics = {
      v: "PostHog",
      w: "Product analytics, funnels and session replays in one tool, so you can see what users do after launch.",
    };
  }

  if (isMob) {
    const p = S.platform ?? "both";
    r.release = {
      v: p === "ios" ? "App Store + TestFlight" : p === "android" ? "Google Play + internal testing" : "App Store and Google Play",
      w: "We prepare the listings, screenshots and review forms, run beta builds with your testers, and handle store review until the app is approved.",
    };
  }

  if (t) {
    r.quality = {
      v: "Automated tests, CI and Sentry",
      w: "Tests run on every change, each feature gets a preview build for your review, and error monitoring alerts us before users report a problem.",
    };
  }

  return r;
}

export function buildTimeline(S: ConfigState): { w: number; phases: Phase[] } {
  const f = S.feats;
  const t = S.type;
  const sc = S.scale;
  let w = 3;
  if (f.includes("auth")) w += 1;
  if (f.includes("payments")) w += 1;
  if (f.includes("realtime")) w += 1.5;
  if (t === "ai" || f.includes("ai_feat")) w += 2;
  if (t === "mobile" || f.includes("mobile_feat")) w += 2;
  if (t === "desktop") w += 2;
  if (f.includes("multitenant")) w += 2;
  if (f.includes("files")) w += 0.5;
  if (f.includes("analytics")) w += 1;
  if (f.includes("admin")) w += 1;
  if (f.includes("chat")) w += 1;
  if (sc === "growth") w += 1.5;
  if (sc === "scale") w += 3;
  if (S.tl === "asap") w = Math.min(w, 7);
  w = Math.round(w);

  // Stages run back to back and always end on week `w`, so the stage list can
  // never show a week beyond the estimate. Each stage has a preferred length;
  // when the estimate is short, stages shrink (never below one week) and
  // whatever is left over goes to the core build.
  const stages: { l: string; len: number; flex?: boolean }[] = [
    { l: "Architecture, design system, repo setup", len: 2 },
  ];
  if (f.includes("auth")) stages.push({ l: "Auth, user management, onboarding flow", len: 2 });
  if (f.includes("payments")) stages.push({ l: "Stripe integration, webhook handlers", len: 1 });
  stages.push({ l: "Core product feature build", len: 1, flex: true });
  stages.push({ l: "QA, performance testing, deployment, handoff", len: 2 });

  const total = () => stages.reduce((sum, stage) => sum + stage.len, 0);
  // Too long for the estimate: trim sign-in first, then setup, then testing.
  for (const label of [
    "Auth, user management, onboarding flow",
    "Architecture, design system, repo setup",
    "QA, performance testing, deployment, handoff",
  ]) {
    const stage = stages.find((item) => item.l === label);
    if (stage && total() > w && stage.len > 1) stage.len -= 1;
  }
  // Still too long (only possible if the estimate is below one week per stage).
  w = Math.max(w, total());
  // Shorter than the estimate: the core build takes the remaining weeks.
  const core = stages.find((item) => item.flex);
  if (core) core.len += w - total();

  const phases: Phase[] = [];
  let start = 1;
  for (const stage of stages) {
    const end = start + stage.len - 1;
    phases.push({ r: stage.len === 1 ? `Wk ${start}` : `Wk ${start}–${end}`, l: stage.l });
    start = end + 1;
  }
  return { w, phases };
}

export function buildArchNotes(S: ConfigState): { notes: string[]; warnings: string[] } {
  const f = S.feats;
  const sc = S.scale;
  const t = S.type;
  const isAI = t === "ai" || f.includes("ai_feat");
  const notes: string[] = [];
  const warnings: string[] = [];

  if (f.includes("multitenant")) {
    warnings.push(
      "Multi-tenancy needs to be baked into the data model from day 1. Retrofitting row-level security onto an existing schema costs 2–4 weeks and creates data migration risk.",
    );
  }
  if (f.includes("realtime") && isAI) {
    warnings.push(
      "Streaming AI responses and WebSocket connections on the same process will block under load. Separate the AI inference service from the realtime layer — they scale differently.",
    );
  }
  if (f.includes("payments") && t === "marketplace") {
    warnings.push(
      "Marketplace payments require Stripe Connect onboarding for each seller. Build this flow early — it has the most friction for end users and needs thorough error handling.",
    );
  }
  if (t === "portfolio") {
    warnings.push(
      "Portfolio scope needs clearer details before we lock a stack: brand direction, page list, case-study content, CMS vs static, animations, and any forms or booking tools. Without those, estimates drift and design rework is likely.",
    );
  }
  if (f.includes("integrations")) {
    warnings.push(
      "Integrations need a clear list of third-party systems, auth methods (OAuth, API keys), rate limits, and which data syncs one-way vs two-way. Vague integration scope is a common source of timeline slip — lock the vendor list and happy-path flows before build starts.",
    );
  }
  if (sc === "pilot") {
    warnings.push(
      "Private beta needs an invite gate, clear expectations with testers, and a plan for breaking changes or data resets. Without that, feedback is noisy and early users lose trust when the product shifts under them.",
    );
  }

  if (sc === "mvp" || sc === "early" || sc === "pilot") {
    notes.push(
      "At this scale a well-structured monolith ships 3x faster than microservices and is easier to debug. Split only when you hit a specific scaling bottleneck, not upfront.",
    );
  }
  if (sc === "pilot") {
    notes.push(
      "Ship one core loop for 0–100 invited users: invite codes or allowlist, a feedback channel, and analytics light enough to learn fast. Defer growth features until the pilot proves the product is worth expanding.",
    );
  }
  if (isAI && (sc === "growth" || sc === "scale")) {
    notes.push(
      "LLM API calls become the highest-cost line item at scale. Implement prompt caching, response caching, and a queue with concurrency limits before growth stage.",
    );
  }
  if (sc === "scale") {
    notes.push(
      "At 100k+ users, database read replicas and a connection pooler (PgBouncer) become necessary before you feel the pain. Design the connection layer correctly from the start.",
    );
  }
  if (!f.includes("auth") && f.includes("mobile_feat")) {
    notes.push(
      "Mobile without auth means no way to recover sessions or tie behavior to a user. Even a soft sign-up-later flow needs a token strategy in place before launch.",
    );
  }
  if (notes.length === 0 && warnings.length === 0) {
    notes.push(
      "Clean build path — no major architectural traps in this combination. Focus on shipping the core loop first, then layer in secondary features.",
    );
  }
  return { notes, warnings };
}
