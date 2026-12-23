"use client";

import { useMemo, useState, type ComponentType, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  Bell,
  Brain,
  Building2,
  Calendar,
  Check,
  Code,
  CreditCard,
  Images,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  Monitor,
  Plug,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  TriangleAlert,
  Upload,
  Video,
  Workflow,
  Zap,
} from "lucide-react";
import { CASE_STUDIES } from "@/lib/case-studies";
import { sectionPaddingX } from "@/lib/design";
import { getProjectBySlug } from "@/lib/projects";
import { CORE, FEATS_BY_TYPE, PHASE_LABEL, buildPlan, planText } from "./plan";
import { ScopeSketch } from "./ScopeSketch";
import {
  STACK_CATS,
  TYPE_LABELS,
  buildTimeline,
  type BuildType,
  type ConfigState,
  type Feature,
  type Scale,
  type StackResult,
  type Timeline,
  PLATFORM_LABELS,
  hasMobileApp,
  type Platform,
} from "./logic";

/**
 * Scope studio: the four scope questions, a live product sketch and a live plan on one screen.
 * Every pick updates the sketch, the week estimate, the launch split and the closest project we built,
 * so a visitor sees what they are deciding instead of reading a result at the end.
 */

type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;
type Opt<V extends string> = { v: V; title: string; sub?: string; Icon?: IconType };

const TYPE_OPTS: Opt<BuildType>[] = [
  { v: "saas", title: "SaaS platform", Icon: LayoutDashboard },
  { v: "mobile", title: "Mobile app", Icon: Smartphone },
  { v: "marketplace", title: "Marketplace", Icon: ArrowLeftRight },
  { v: "ai", title: "AI product", Icon: Brain },
  { v: "ecom", title: "E-commerce", Icon: ShoppingCart },
  { v: "automation", title: "Automation", Icon: Workflow },
  { v: "api", title: "API / backend", Icon: Code },
  { v: "desktop", title: "Desktop app", Icon: Monitor },
  { v: "portfolio", title: "Portfolio site", Icon: Images },
];

const FEAT_ICON: Record<Feature, IconType> = {
  auth: ShieldCheck,
  payments: CreditCard,
  admin: Settings,
  search: Search,
  booking: Calendar,
  chat: MessageCircle,
  video: Video,
  notifications: Bell,
  analytics: BarChart3,
  ai_feat: Sparkles,
  mobile_feat: Smartphone,
  files: Upload,
  integrations: Plug,
  realtime: Zap,
  multitenant: Building2,
  maps: MapPin,
};

const SCALE_OPTS: Opt<Scale>[] = [
  { v: "pilot", title: "Private beta", sub: "Up to 100" },
  { v: "mvp", title: "MVP", sub: "Up to 500" },
  { v: "early", title: "Early traction", sub: "500 to 10k" },
  { v: "growth", title: "Growth", sub: "10k to 100k" },
  { v: "scale", title: "Scale", sub: "100k+" },
];

const TL_OPTS: Opt<Timeline>[] = [
  { v: "asap", title: "ASAP", sub: "Under 6 weeks" },
  { v: "normal", title: "2 to 3 months" },
  { v: "comfortable", title: "3 to 6 months" },
  { v: "flexible", title: "Flexible" },
];

/** Features switched on when a product type is picked, so the plan is useful after one click. */
const STARTER: Record<BuildType, readonly Feature[]> = CORE;

/** The published case study closest to each product type. Null where we have none to show. */
const CLOSEST: Record<BuildType, string | null> = {
  saas: "alter-house",
  mobile: "quatta",
  marketplace: "task",
  ai: "task",
  ecom: "brello-health",
  automation: "araya",
  api: null,
  desktop: null,
  portfolio: "maverickmotors",
};

const INITIAL: ConfigState = { type: null, feats: [], scale: "mvp", tl: "normal" };

const LABEL = "font-sans text-[13px] font-semibold tracking-[0.14em] text-[#049B56] uppercase dark:text-[#05FF85]";
const PANEL = "rounded-[1.35rem] border border-zinc-200 bg-white dark:border-white/10 dark:bg-[#111212]";

function closestSlug(state: ConfigState): string | null {
  if (!state.type) return null;
  if (state.feats.includes("video")) return "teledental";
  if (state.feats.includes("multitenant")) return "araya";
  return CLOSEST[state.type];
}

/** Parses "Wk 3–4" or "Wk 5" into [start, end]. */
function weekRange(label: string): [number, number] {
  const nums = label.match(/\d+/g)?.map(Number) ?? [1];
  return [nums[0], nums[1] ?? nums[0]];
}

function Chip({
  selected,
  onClick,
  children,
  className = "",
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left font-sans text-[14px] leading-tight font-medium transition ${
        selected
          ? "border-[#05C46C] bg-[#05FF85]/15 text-[#0C1013] dark:border-[#05FF85]/70 dark:text-white"
          : "border-zinc-200 bg-white text-[#3f3f46] hover:border-[#05C46C]/60 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-[#05FF85]/40"
      } ${className}`}
    >
      {children}
    </button>
  );
}

function StackDetails({ stack, notes }: { stack: StackResult; notes: string[] }) {
  const keys = Object.keys(stack) as (keyof StackResult)[];
  return (
    <div className={`${PANEL} mt-4 p-5 sm:p-6`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className={LABEL}>Recommended tech stack</p>
        <p className="font-sans text-[13px] text-[#757472] dark:text-zinc-400">
          Picked from your choices. Share it with your technical team.
        </p>
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {keys.map((k) => {
          const item = stack[k];
          if (!item) return null;
          return (
            <div key={k} className="rounded-2xl border border-zinc-200 p-4 dark:border-white/10">
              <dt className="font-sans text-[12px] font-semibold tracking-[0.1em] text-[#757472] uppercase dark:text-zinc-400">{STACK_CATS[k]}</dt>
              <dd className="mt-1 font-sans text-[15px] font-bold text-[#0C1013] dark:text-white">{item.v}</dd>
              <dd className="mt-1.5 font-sans text-[13px] leading-relaxed text-[#52525C] dark:text-zinc-300">{item.w}</dd>
            </div>
          );
        })}
      </dl>
      {notes.length ? (
        <details className="group mt-4 border-t border-zinc-200 pt-4 dark:border-white/10">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-[14px] font-semibold text-[#0C1013] dark:text-white [&::-webkit-details-marker]:hidden">
            Build notes for engineers
            <span aria-hidden className="text-xl leading-none text-[#049B56] transition-transform group-open:rotate-45 dark:text-[#05FF85]">
              +
            </span>
          </summary>
          <ul className="mt-3 space-y-2">
            {notes.map((n) => (
              <li key={n} className="flex gap-2.5 font-sans text-[14px] leading-relaxed text-[#52525C] dark:text-zinc-300">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[#05C46C]" />
                {n}
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  );
}

export function ScopeConfigurator() {
  const [state, setState] = useState<ConfigState>(INITIAL);

  const plan = useMemo(() => {
    const base = buildPlan(state);
    if (!base) return null;
    const slug = closestSlug(state);
    const project = slug ? getProjectBySlug(slug) : null;
    const stat = slug ? CASE_STUDIES[slug]?.stats[0] : undefined;
    return { ...base, project, stat };
  }, [state]);

  const mobileApp = hasMobileApp(state);
  const platform: Platform = state.platform ?? "both";

  // Sending the plan to the visitor (and to our team) by email.
  const [send, setSend] = useState<{ status: "idle" | "sending" | "sent" | "error"; message?: string }>({ status: "idle" });
  const [copied, setCopied] = useState(false);

  const sendPlan = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSend({ status: "sending" });
    try {
      const res = await fetch("/api/scope-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.get("firstName"),
          email: data.get("email"),
          business: data.get("business"),
          phone: data.get("phone"),
          state,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Could not send the plan");
      setSend({ status: "sent" });
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: "generate_lead", lead_source: "/scope", lead_industry: state.type ?? "" });
    } catch (error) {
      setSend({ status: "error", message: error instanceof Error ? error.message : "Could not send the plan" });
    }
  };

  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(planText(state));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  /** Weeks a feature would add to the current plan. Shown on chips that are not picked yet. */
  const addedWeeks = (feat: Feature) => {
    if (!state.type || state.feats.includes(feat)) return 0;
    return buildTimeline({ ...state, feats: [...state.feats, feat] }).w - buildTimeline(state).w;
  };

  const pickType = (type: BuildType) =>
    setState((s) =>
      s.type === type
        ? s
        : {
            ...s,
            type,
            // Each product type has its own feature list, so start from that type's essentials.
            feats: [...STARTER[type]],
          },
    );

  const toggleFeat = (feat: Feature) =>
    setState((s) => ({
      ...s,
      feats: s.feats.includes(feat) ? s.feats.filter((f) => f !== feat) : [...s.feats, feat],
    }));

  const featOpts = state.type ? FEATS_BY_TYPE[state.type] : [];
  const title = (feat: Feature) => featOpts.find(([id]) => id === feat)?.[1] ?? feat;

  return (
    <section
      id="scope-configurator"
      aria-labelledby="scope-configurator-heading"
      className="relative w-full max-w-[100vw] scroll-mt-28 bg-[#F7F6F2] py-12 dark:bg-[#050505] sm:py-16"
    >
      <div className={`mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <div>
            <h2
              id="scope-configurator-heading"
              className="font-sans text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.12] font-bold text-[#0C1013] dark:text-white"
            >
              Scope <span className="text-[#94928E] dark:text-zinc-400">your build</span>
            </h2>
            <p className="mt-2 max-w-[40rem] font-sans text-base leading-[1.6] text-[#52525C] dark:text-zinc-300">
              Pick what you are building. The sketch, the timeline and the launch plan update as you click.
            </p>
          </div>
          <p className="font-sans text-[14px] text-[#757472] dark:text-zinc-400">About one minute. No sign-up.</p>
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)_minmax(0,23rem)]">
          {/* 1. Choices */}
          <div className={`${PANEL} p-4 sm:p-5`}>
            <p className={LABEL}>1. What are you building?</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {TYPE_OPTS.map(({ v, title: t, Icon }) => (
                <Chip key={v} selected={state.type === v} onClick={() => pickType(v)} className="flex-col items-start !gap-1.5 !px-2.5">
                  {Icon ? <Icon className="size-[18px] text-[#049B56] dark:text-[#05FF85]" strokeWidth={1.8} /> : null}
                  <span className="text-[13px]">{t}</span>
                </Chip>
              ))}
            </div>

            <p className={`${LABEL} mt-5`}>2. What should it do?</p>
            {state.type ? (
              <div className="mt-3 grid grid-cols-2 gap-2">
                {featOpts.map(([v, t]) => {
                  const Icon = FEAT_ICON[v];
                  const selected = state.feats.includes(v);
                  const add = addedWeeks(v);
                  return (
                    <Chip key={v} selected={selected} onClick={() => toggleFeat(v)} className="!px-2.5">
                      {selected ? (
                        <Check className="size-4 shrink-0 text-[#049B56] dark:text-[#05FF85]" strokeWidth={2.4} />
                      ) : (
                        <Icon className="size-4 shrink-0 text-[#94928E]" strokeWidth={1.8} />
                      )}
                      <span className="min-w-0 flex-1 text-[13px] leading-[1.2]">{t}</span>
                      {add > 0 ? (
                        <span className="shrink-0 font-sans text-[11px] font-semibold text-[#94928E]">+{add} wk</span>
                      ) : null}
                    </Chip>
                  );
                })}
              </div>
            ) : (
              <p className="mt-3 rounded-xl border border-dashed border-zinc-300 px-3 py-4 font-sans text-[14px] text-[#757472] dark:border-white/15 dark:text-zinc-400">
                Pick a product type above. You will see only the features that fit it.
              </p>
            )}

            {mobileApp ? (
              <>
                <p className="mt-4 font-sans text-[13px] font-semibold text-[#0C1013] dark:text-white">Which phones?</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(Object.keys(PLATFORM_LABELS) as Platform[]).map((v) => (
                    <Chip key={v} selected={platform === v} onClick={() => setState((s) => ({ ...s, platform: v }))} className="!py-1.5">
                      <span className="text-[13px]">{PLATFORM_LABELS[v]}</span>
                    </Chip>
                  ))}
                </div>
              </>
            ) : null}

            <p className={`${LABEL} mt-5`}>3. Users at launch</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SCALE_OPTS.map(({ v, title: t, sub }) => (
                <Chip key={v} selected={state.scale === v} onClick={() => setState((s) => ({ ...s, scale: v }))} className="!py-1.5">
                  <span className="text-[13px]">
                    {t}
                    {sub ? <span className="ml-1 font-normal text-[#757472] dark:text-zinc-400">{sub}</span> : null}
                  </span>
                </Chip>
              ))}
            </div>

            <p className={`${LABEL} mt-5`}>4. When do you need it?</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {TL_OPTS.map(({ v, title: t }) => (
                <Chip key={v} selected={state.tl === v} onClick={() => setState((s) => ({ ...s, tl: v }))} className="!py-1.5">
                  <span className="text-[13px]">{t}</span>
                </Chip>
              ))}
            </div>
          </div>

          {/* 2. Live sketch and timeline */}
          <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[1.35rem] bg-[#0C1013] p-5 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="flex items-center gap-2 font-sans text-[13px] font-semibold tracking-[0.14em] text-[#05FF85] uppercase">
                  <span className="size-1.5 rounded-full bg-[#05FF85]" />
                  Live sketch
                </p>
                <p className="font-sans text-[14px] text-white/65">
                  {state.type
                    ? `${TYPE_LABELS[state.type]}, ${state.feats.length} feature${state.feats.length === 1 ? "" : "s"}`
                    : "Pick a product type to start"}
                </p>
              </div>
              <div className="mt-5">
<ScopeSketch type={state.type} feats={state.feats} platform={platform} />
              </div>
            </div>

            {plan ? (
              <div className={`${PANEL} p-5 sm:p-6`}>
                <div className="flex items-baseline justify-between gap-4">
                  <p className={LABEL}>How the {plan.timeline.w} weeks are spent</p>
                  <p className="font-sans text-[13px] text-[#757472] dark:text-zinc-400">You approve each stage</p>
                </div>
                <ol className="mt-4 space-y-2.5">
                  {plan.timeline.phases.map((phase) => {
                    const [start, end] = weekRange(phase.r);
                    const total = Math.max(plan.timeline.w, end);
                    const left = ((start - 1) / total) * 100;
                    const width = Math.max(((end - start + 1) / total) * 100, 6);
                    return (
                      <li key={phase.r + phase.l} className="grid grid-cols-[minmax(0,1fr)] gap-1 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:items-center sm:gap-4">
                        <span className="font-sans text-[14px] leading-snug text-[#0C1013] dark:text-zinc-100">{PHASE_LABEL[phase.l] ?? phase.l}</span>
                        <span className="relative block h-6 rounded-full bg-zinc-100 dark:bg-white/[0.06]">
                          <span
                            className="absolute inset-y-0 flex items-center justify-center rounded-full bg-[#05C46C] px-2 font-sans text-[11px] font-bold whitespace-nowrap text-[#0C1013]"
                            style={{ left: `${left}%`, width: `${width}%` }}
                          >
                            {phase.r}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ) : null}
          </div>

          {/* 3. Live plan */}
          <aside className={`${PANEL} flex flex-col p-5 sm:p-6 lg:col-span-2 xl:sticky xl:top-24 xl:col-span-1 xl:self-start`} aria-live="polite">
            <p className={LABEL}>Your plan</p>
            {plan ? (
              <>
                <div className="mt-3 flex items-end gap-3">
                  <p className="font-sans text-[3.25rem] leading-none font-bold text-[#0C1013] dark:text-white">
                    {plan.timeline.w}
                    <span className="ml-1.5 text-xl font-semibold text-[#757472] dark:text-zinc-400">weeks</span>
                  </p>
                </div>
                <p className="mt-2 font-sans text-[14px] leading-snug text-[#52525C] dark:text-zinc-300">
                  Estimate for 2 dedicated developers. We confirm it in a written scope after one call.
                </p>

                <div className="mt-5 rounded-2xl border border-[#05C46C]/40 bg-[#05FF85]/10 p-4">
                  <p className="font-sans text-[14px] font-bold text-[#0C1013] dark:text-white">
                    {plan.later.length
                      ? `Launch in about ${plan.firstWeeks} weeks, then add the rest`
                      : "This fits one launch"}
                  </p>
                  <p className="mt-1 font-sans text-[13px] leading-snug text-[#52525C] dark:text-zinc-300">
                    {plan.later.length
                      ? `Going live with the essentials first gets you real users about ${plan.timeline.w - plan.firstWeeks} weeks sooner.`
                      : "Nothing here needs to wait for a second phase."}
                  </p>
                  <p className="mt-3 font-sans text-[12px] font-semibold tracking-[0.1em] text-[#049B56] uppercase dark:text-[#05FF85]">
                    Launch first
                  </p>
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {plan.first.length ? (
                      plan.first.map((f) => (
                        <li key={f} className="rounded-full bg-[#0C1013] px-2.5 py-1 font-sans text-[12px] font-medium text-white dark:bg-white dark:text-[#0C1013]">
                          {title(f)}
                        </li>
                      ))
                    ) : (
                      <li className="font-sans text-[13px] text-[#757472] dark:text-zinc-400">Pick features to see the split.</li>
                    )}
                  </ul>
                  {plan.later.length ? (
                    <>
                      <p className="mt-3 font-sans text-[12px] font-semibold tracking-[0.1em] text-[#757472] uppercase dark:text-zinc-400">
                        Add after launch
                      </p>
                      <ul className="mt-1.5 flex flex-wrap gap-1.5">
                        {plan.later.map((f) => (
                          <li key={f} className="rounded-full border border-zinc-300 px-2.5 py-1 font-sans text-[12px] font-medium text-[#3f3f46] dark:border-white/20 dark:text-zinc-300">
                            {title(f)}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </div>

                {plan.arch.warnings[0] ? (
                  <div className="mt-4 flex gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/[0.08] p-4">
                    <TriangleAlert className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" strokeWidth={1.8} />
                    <div>
                      <p className="font-sans text-[14px] font-bold text-[#0C1013] dark:text-white">Decide this early</p>
                      <p className="mt-1 font-sans text-[13px] leading-snug text-[#52525C] dark:text-zinc-300">{plan.arch.warnings[0]}</p>
                    </div>
                  </div>
                ) : null}

                {plan.project ? (
                  <Link
                    href={`/projects/${plan.project.slug}`}
                    className="group mt-4 flex items-center gap-3 rounded-2xl border border-zinc-200 p-3 transition hover:border-[#05C46C]/70 dark:border-white/10"
                  >
                    <span className="relative block h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-zinc-100 dark:bg-white/5">
                      <Image src={plan.project.heroSrc} alt={`${plan.project.title} project screenshot`} fill sizes="96px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-sans text-[12px] font-semibold tracking-[0.1em] text-[#757472] uppercase dark:text-zinc-400">
                        Closest build we shipped
                      </span>
                      <span className="mt-0.5 block truncate font-sans text-[15px] font-bold text-[#0C1013] dark:text-white">
                        {plan.project.title}
                      </span>
                      <span className="block truncate font-sans text-[13px] text-[#52525C] dark:text-zinc-300">
                        {plan.stat ? `${plan.stat.value} · ${plan.stat.label}` : plan.project.subtitle}
                      </span>
                    </span>
                    <ArrowRight className="ml-auto size-4 shrink-0 text-[#049B56] transition-transform group-hover:translate-x-0.5 dark:text-[#05FF85]" />
                  </Link>
                ) : null}

                <div className="mt-5 flex flex-col gap-2 pt-1">
                  <Link
                    href="/book"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#05FF85] px-6 font-sans text-base font-semibold text-[#0C1013] transition hover:bg-[#0C1013] hover:text-white dark:hover:bg-white dark:hover:text-[#0C1013]"
                  >
                    Book a call about this plan
                    <ArrowRight className="size-4" />
                  </Link>
                </div>

                <div className="mt-4 rounded-2xl border border-zinc-200 p-4 dark:border-white/10">
                  <p className="font-sans text-[14px] font-bold text-[#0C1013] dark:text-white">Keep a copy of this plan</p>
                  {send.status === "sent" ? (
                    <p className="mt-2 flex items-start gap-2 font-sans text-[14px] text-[#049B56] dark:text-[#05FF85]" role="status">
                      <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.4} />
                      Sent. Check your inbox for your plan.
                    </p>
                  ) : (
                    <form onSubmit={sendPlan} className="mt-2 flex flex-col gap-2">
                      <p className="font-sans text-[13px] leading-snug text-[#52525C] dark:text-zinc-300">
                        We email you the estimate and launch plan. Our team gets a copy, so the call starts from it.
                      </p>
                      <input
                        name="firstName"
                        required
                        autoComplete="given-name"
                        placeholder="First name"
                        aria-label="First name"
                        className="h-10 rounded-lg border border-zinc-300 bg-white px-3 font-sans text-[14px] text-[#0C1013] outline-none focus:border-[#05C46C] dark:border-white/15 dark:bg-white/[0.04] dark:text-white"
                      />
                      <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="Work email"
                        aria-label="Work email"
                        className="h-10 rounded-lg border border-zinc-300 bg-white px-3 font-sans text-[14px] text-[#0C1013] outline-none focus:border-[#05C46C] dark:border-white/15 dark:bg-white/[0.04] dark:text-white"
                      />
                      <input
                        name="business"
                        required
                        maxLength={160}
                        autoComplete="organization"
                        placeholder="Product or business name"
                        aria-label="Product or business name"
                        className="h-10 rounded-lg border border-zinc-300 bg-white px-3 font-sans text-[14px] text-[#0C1013] outline-none focus:border-[#05C46C] dark:border-white/15 dark:bg-white/[0.04] dark:text-white"
                      />
                      <input
                        name="phone"
                        type="tel"
                        maxLength={40}
                        autoComplete="tel"
                        placeholder="Phone number (optional)"
                        aria-label="Phone number (optional)"
                        className="h-10 rounded-lg border border-zinc-300 bg-white px-3 font-sans text-[14px] text-[#0C1013] outline-none focus:border-[#05C46C] dark:border-white/15 dark:bg-white/[0.04] dark:text-white"
                      />
                      <button
                        type="submit"
                        disabled={send.status === "sending"}
                        className="h-10 rounded-full bg-[#0C1013] font-sans text-[14px] font-semibold text-white transition hover:opacity-90 disabled:opacity-60 dark:bg-white dark:text-[#0C1013]"
                      >
                        {send.status === "sending" ? "Sending…" : "Email me this plan"}
                      </button>
                      {send.status === "error" ? (
                        <p className="font-sans text-[13px] text-red-600 dark:text-red-400" role="alert">
                          {send.message}. You can still copy the plan below.
                        </p>
                      ) : null}
                    </form>
                  )}
                  <div className="mt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={copyPlan}
                      className="font-sans text-[13px] font-semibold text-[#049B56] underline-offset-2 hover:underline dark:text-[#05FF85]"
                    >
                      {copied ? "Copied" : "Copy plan as text"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setState(INITIAL);
                        setSend({ status: "idle" });
                      }}
                      className="font-sans text-[13px] font-medium text-[#757472] transition hover:text-[#0C1013] dark:text-zinc-400 dark:hover:text-white"
                    >
                      Start over
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="mt-3 flex flex-1 flex-col">
                <p className="font-sans text-[3.25rem] leading-none font-bold text-zinc-300 dark:text-white/20">
                  ?<span className="ml-1.5 text-xl font-semibold">weeks</span>
                </p>
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#52525C] dark:text-zinc-300">
                  Pick a product type and this fills in with:
                </p>
                <ul className="mt-3 space-y-2.5">
                  {[
                    "A week estimate that moves with every feature",
                    "What to launch first and what can wait",
                    "The one decision to make early",
                    "The closest product we have already shipped",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2.5 font-sans text-[15px] text-[#0C1013] dark:text-white">
                      <Check className="mt-0.5 size-[18px] shrink-0 text-[#049B56] dark:text-[#05FF85]" strokeWidth={2.2} />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {plan ? <StackDetails stack={plan.stack} notes={[...plan.arch.warnings.slice(1), ...plan.arch.notes]} /> : null}
      </div>
    </section>
  );
}
