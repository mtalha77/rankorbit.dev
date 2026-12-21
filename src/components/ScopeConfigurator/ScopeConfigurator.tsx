"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { scrollRootToElement } from "@/components/SmoothScroll/scroll-root";
import { sectionPaddingX } from "@/lib/design";
import { easings } from "@/lib/design/motion";

const softEase = easings.outQuart;
const springSoft = { type: "spring" as const, stiffness: 160, damping: 26, mass: 1 };
import {
  ArrowLeftRight,
  BarChart3,
  Bell,
  Brain,
  Building2,
  Calendar,
  ChartLine,
  Check,
  Code,
  CreditCard,
  FlaskConical,
  Flame,
  Hourglass,
  Images,
  Infinity,
  LayoutDashboard,
  MessageCircle,
  Monitor,
  Plug,
  Rocket,
  Search,
  Server,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  TrendingUp,
  Upload,
  Video,
  MapPin,
  Workflow,
  Zap,
} from "lucide-react";
import {
  SCALE_LABELS,
  STACK_CATS,
  TYPE_LABELS,
  buildArchNotes,
  buildStack,
  buildTimeline,
  type BuildType,
  type ConfigState,
  type Feature,
  type Scale,
  type StackResult,
  type Timeline,
} from "./logic";
import { ProductPreview } from "@/components/custom-software/product-preview";
import type { BuilderFeature, WidgetKind } from "@/lib/industry-builder";

type Step = 1 | 2 | 3 | 4 | "R";

type Opt = {
  v: string;
  title: string;
  sub?: string;
  Icon: ComponentType<{ className?: string; strokeWidth?: number }>;
};

const TYPE_OPTS: Opt[] = [
  { v: "saas", title: "SaaS platform", sub: "Subscription product, multi-user", Icon: LayoutDashboard },
  { v: "mobile", title: "Mobile app", sub: "iOS and/or Android", Icon: Smartphone },
  { v: "desktop", title: "Desktop app", sub: "Windows, macOS, and/or Linux", Icon: Monitor },
  { v: "marketplace", title: "Marketplace", sub: "Two-sided platform, listings", Icon: ArrowLeftRight },
  { v: "ai", title: "AI product", sub: "LLM-powered, agents, embeddings", Icon: Brain },
  { v: "automation", title: "Automation", sub: "Jobs, integrations, pipelines", Icon: Workflow },
  { v: "api", title: "API / backend", sub: "Developer-facing service", Icon: Code },
  { v: "ecom", title: "E-commerce", sub: "Products, catalog, checkout", Icon: ShoppingCart },
  { v: "portfolio", title: "Portfolio", sub: "Personal or studio showcase site", Icon: Images },
];

const FEAT_OPTS: Opt[] = [
  { v: "auth", title: "Auth & roles", Icon: ShieldCheck },
  { v: "payments", title: "Payments", Icon: CreditCard },
  { v: "realtime", title: "Real-time", Icon: Zap },
  { v: "ai_feat", title: "AI / LLM", Icon: Sparkles },
  { v: "mobile_feat", title: "Mobile app", Icon: Smartphone },
  { v: "multitenant", title: "Multi-tenant", Icon: Building2 },
  { v: "files", title: "File uploads", Icon: Upload },
  { v: "search", title: "Search & filters", Icon: Search },
  { v: "chat", title: "Chat / messaging", Icon: MessageCircle },
  { v: "integrations", title: "Integrations", Icon: Plug },
  { v: "analytics", title: "Analytics", Icon: BarChart3 },
  { v: "admin", title: "Admin panel", Icon: Settings },
  { v: "booking", title: "Booking", Icon: Calendar },
  { v: "video", title: "Video calls", Icon: Video },
  { v: "notifications", title: "Notifications", Icon: Bell },
  { v: "maps", title: "Maps", Icon: MapPin },
];

/** How each feature is drawn in the live product sketch. */
const FEAT_WIDGET: Record<Feature, WidgetKind> = {
  auth: "profile",
  payments: "payments",
  realtime: "chart",
  ai_feat: "ai",
  mobile_feat: "profile",
  multitenant: "table",
  files: "form",
  search: "cards",
  chat: "chat",
  integrations: "table",
  analytics: "chart",
  admin: "table",
  booking: "calendar",
  video: "video",
  notifications: "chat",
  maps: "map",
};

const SCALE_OPTS: Opt[] = [
  { v: "pilot", title: "Pilot / Private beta", sub: "0–100 invited users", Icon: FlaskConical },
  { v: "mvp", title: "MVP", sub: "0–500 users, prove the concept", Icon: Rocket },
  { v: "early", title: "Early traction", sub: "500–10k users", Icon: TrendingUp },
  { v: "growth", title: "Growth", sub: "10k–100k users", Icon: ChartLine },
  { v: "scale", title: "Scale", sub: "100k+ users, enterprise-ready", Icon: Server },
];

const TL_OPTS: Opt[] = [
  { v: "asap", title: "ASAP", sub: "Ship in under 6 weeks", Icon: Flame },
  { v: "normal", title: "2–3 months", sub: "Solid MVP, breathing room", Icon: Calendar },
  { v: "comfortable", title: "3–6 months", sub: "Full-featured, well-tested", Icon: Hourglass },
  { v: "flexible", title: "Flexible", sub: "Quality over speed", Icon: Infinity },
];

const INITIAL: ConfigState = { type: null, feats: [], scale: null, tl: null };

const STEP_COPY: Record<
  1 | 2 | 3 | 4,
  { label: string; question: string; hint: string }
> = {
  1: {
    label: "Step 1",
    question: "What are you building?",
    hint: "Pick the product type that fits best. We'll build the stack and timeline around it.",
  },
  2: {
    label: "Step 2",
    question: "Which features do you need?",
    hint: "Select everything that applies. We'll fine-tune the list together on the call.",
  },
  3: {
    label: "Step 3",
    question: "Expected scale at launch?",
    hint: "Be honest about day-one users, because they shape the architecture.",
  },
  4: {
    label: "Step 4",
    question: "What's your timeline pressure?",
    hint: "Speed or polish? We'll size the build to suit.",
  },
};

function ProgressDots({ step }: { step: Step }) {
  const active = step === "R" ? 4 : step;
  return (
    <div className="flex items-center gap-1.5" aria-hidden>
      {[1, 2, 3, 4].map((n) => (
        <span
          key={n}
          className={[
            "h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            n === active
              ? "w-4 bg-[#05FF85]"
              : n < active
                ? "w-1.5 bg-[#05FF85]/50"
                : "w-1.5 bg-zinc-300 dark:bg-white/20",
          ].join(" ")}
        />
      ))}
    </div>
  );
}

/** Polar position for option orbs (0 = top, clockwise). Transform kept off so Framer can animate. */
function orbStyle(index: number, total: number, radiusPct: number) {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const x = 50 + Math.cos(angle) * radiusPct;
  const y = 50 + Math.sin(angle) * radiusPct;
  return {
    left: `${x}%`,
    top: `${y}%`,
  } as const;
}

function OptionOrb({
  opt,
  selected,
  onClick,
  index,
  compact,
  mobileFit,
}: {
  opt: Opt;
  selected: boolean;
  onClick: () => void;
  index: number;
  compact?: boolean;
  /** Step 3 mobile: keep long labels inside the circle. */
  mobileFit?: boolean;
}) {
  const Icon = opt.Icon;
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        opacity: { duration: 0.85, delay: 0.12 + index * 0.06, ease: softEase },
        scale: { ...springSoft, delay: 0.12 + index * 0.06 },
      }}
      whileHover={
        reduceMotion
          ? undefined
          : { scale: 1.04, transition: { duration: 0.35, ease: softEase } }
      }
      whileTap={{ scale: 0.97, transition: { duration: 0.2, ease: softEase } }}
      aria-pressed={selected}
      className={[
        "group relative flex aspect-square flex-col items-center justify-center rounded-full border text-center will-change-transform transition-[background-color,border-color,box-shadow] duration-300",
        compact
          ? "w-[7.25rem] px-2 py-2 sm:w-[9.25rem] sm:px-2.5 sm:py-2.5 lg:w-[8.5rem]"
          : mobileFit
            ? "w-[7.75rem] overflow-hidden px-1.5 py-2 sm:w-[10rem] sm:px-3 sm:py-3 lg:w-[10.75rem] lg:px-3 xl:w-[11.5rem]"
            : "w-[7.75rem] px-2.5 py-2.5 sm:w-[10rem] sm:px-3 sm:py-3 lg:w-[10.75rem] xl:w-[11.5rem]",
        selected
          ? "border-[#049B56] bg-[#05FF85]/18 shadow-[0_0_24px_-8px_rgba(4,155,86,0.35)] dark:border-[#05FF85] dark:bg-[#05FF85]/12 dark:shadow-[0_0_28px_-6px_rgba(5,255,133,0.55)]"
          : "border-[#049B56]/40 bg-white shadow-[0_8px_24px_-16px_rgba(12,16,19,0.35)] dark:border-[#05FF85]/55 dark:bg-[#0a0a0a]/90 dark:shadow-[0_0_0_1px_rgba(5,255,133,0.08)]",
        "hover:border-[#05FF85] hover:bg-[#05FF85] hover:shadow-[0_0_28px_-6px_rgba(5,255,133,0.45)]",
      ].join(" ")}
    >
      <AnimatePresence>
        {selected ? (
          <motion.span
            key="check"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={springSoft}
            className="absolute right-2.5 top-2.5 z-10 flex size-5 items-center justify-center rounded-full bg-[#0C1013] sm:right-3 sm:top-3"
          >
            <Check className="size-3 text-[#05FF85]" strokeWidth={3} />
          </motion.span>
        ) : null}
      </AnimatePresence>
      <Icon
        className={[
          "transition-colors duration-300 group-hover:text-[#0C1013]",
          mobileFit ? "mb-1 size-6 sm:mb-2 sm:size-8" : "mb-2",
          !mobileFit && (compact ? "size-6 sm:size-7" : "size-7 sm:size-8"),
          "text-[#049B56] dark:text-[#05FF85]",
        ]
          .filter(Boolean)
          .join(" ")}
        strokeWidth={1.75}
      />
      <span
        className={[
          "font-sans font-semibold tracking-[0.01em] text-[#0C1013] transition-colors duration-300 group-hover:text-[#0C1013] dark:text-white",
          mobileFit
            ? "line-clamp-2 max-w-full px-0.5 text-[0.7rem] leading-tight sm:text-base sm:leading-snug"
            : compact
              ? "text-sm leading-snug sm:text-[0.9375rem]"
              : "text-[0.9375rem] leading-snug sm:text-base",
        ].join(" ")}
      >
        {opt.title}
      </span>
      {opt.sub && !compact ? (
        <span
          className={[
            "font-sans text-[#757472] transition-colors duration-300 group-hover:text-[#0C1013]/75 dark:text-zinc-400",
            mobileFit
              ? "mt-0.5 line-clamp-2 max-w-full px-0.5 text-[0.625rem] leading-tight sm:mt-1.5 sm:text-sm sm:leading-snug"
              : "mt-1.5 line-clamp-2 text-[0.8125rem] leading-snug sm:text-sm",
          ].join(" ")}
        >
          {opt.sub}
        </span>
      ) : null}
    </motion.button>
  );
}

function RadialQuestionStep({
  step,
  options,
  isSelected,
  onSelect,
  onBack,
  onNext,
  nextDisabled,
  nextLabel = "Next",
}: {
  step: 1 | 2 | 3 | 4;
  options: Opt[];
  isSelected: (v: string) => boolean;
  onSelect: (v: string) => void;
  onBack?: () => void;
  onNext: () => void;
  nextDisabled?: boolean;
  nextLabel?: string;
}) {
  const copy = STEP_COPY[step];
  const reduceMotion = useReducedMotion();
  const n = options.length;
  const compact = n >= 9;
  const radiusPct = n >= 12 ? 39 : n >= 9 ? 37 : n >= 5 ? 35 : 33;

  return (
    <div className="relative w-full">
      {/* Mobile / tablet: stacked question + circle grid */}
      <div className="lg:hidden">
        <div className="rounded-[1.35rem] border border-zinc-200/90 bg-white p-4 shadow-[0_16px_40px_-24px_rgba(12,16,19,0.28)] dark:border-white/10 dark:bg-[#141414] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.8)] sm:p-6">
          <p className="font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-[#049B56] dark:text-[#05FF85] sm:text-sm">
            {copy.label}
          </p>
          <h3 className="mt-2 font-sans text-[1.5rem] font-bold tracking-[0.02em] text-[#0C1013] dark:text-white sm:text-3xl">
            {copy.question}
          </h3>
          <p className="mt-2 font-sans text-[0.9375rem] leading-relaxed text-[#757472] dark:text-zinc-400 sm:text-lg">
            {copy.hint}
          </p>

          <div className="mt-5 grid grid-cols-2 justify-items-center gap-3 sm:mt-6 sm:flex sm:flex-wrap sm:justify-center sm:gap-4">
            {options.map((opt, i) => (
              <OptionOrb
                key={opt.v}
                opt={opt}
                index={i}
                compact={compact}
                mobileFit={step === 3}
                selected={isSelected(opt.v)}
                onClick={() => onSelect(opt.v)}
              />
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-zinc-200/90 pt-5 dark:border-white/10 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
            <ProgressDots step={step} />
            <div className="flex w-full gap-2 sm:w-auto">
              {onBack ? (
                <button
                  type="button"
                  onClick={onBack}
                  className="flex-1 rounded-full border border-zinc-300 px-5 py-2.5 font-sans text-[13px] font-medium text-[#757472] transition hover:border-[#049B56]/45 hover:text-[#0C1013] dark:border-white/15 dark:text-zinc-400 dark:hover:border-white/30 dark:hover:text-white sm:flex-none"
                >
                  Back
                </button>
              ) : null}
              <button
                type="button"
                onClick={onNext}
                disabled={nextDisabled}
                className="flex-1 rounded-full bg-[#05FF85] px-6 py-2.5 font-sans text-[13px] font-semibold text-[#0C1013] transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-30 sm:flex-none"
              >
                {nextLabel}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop: question center + option orbs on the ring */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[52rem] lg:block xl:max-w-[56rem]">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#05FF85]/[0.07] blur-[90px]"
        />
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full text-[#05FF85]"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r={radiusPct}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.35"
            strokeOpacity="0.55"
          />
          <circle
            cx="50"
            cy="50"
            r={radiusPct}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.15"
            strokeOpacity="0.25"
            strokeDasharray="2 3"
          />
        </svg>

        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
        >
          {options.map((_, i) => {
            const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
            const spoke = radiusPct - 8;
            const x2 = 50 + Math.cos(angle) * spoke;
            const y2 = 50 + Math.sin(angle) * spoke;
            return (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={x2}
                y2={y2}
                stroke="#05FF85"
                strokeWidth="0.2"
                strokeOpacity="0.35"
              />
            );
          })}
        </svg>

        {/* Position shell stays CSS-centered; motion runs on the inner card only */}
        <div className="absolute left-1/2 top-1/2 z-20 w-[min(100%,19rem)] -translate-x-1/2 -translate-y-1/2 xl:w-[21rem]">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.985, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 1.8,
              ease: [0.16, 1, 0.3, 1],
              opacity: { duration: 1.65, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 1.85, ease: [0.16, 1, 0.3, 1] },
              y: { duration: 1.8, ease: [0.16, 1, 0.3, 1] },
            }}
            className="rounded-[1.35rem] border border-zinc-200/90 bg-white p-5 shadow-[0_20px_48px_-28px_rgba(12,16,19,0.35)] dark:border-white/10 dark:bg-[#141414] dark:shadow-[0_28px_70px_-30px_rgba(0,0,0,0.9)] xl:p-7"
          >
            <div className="flex items-center gap-2.5">
              <p className="font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-[#049B56] dark:text-[#05FF85]">
                {copy.label}
              </p>
              <span
                aria-hidden
                className="inline-flex size-7 items-center justify-center rounded-full border border-[#049B56]/45 text-base leading-none text-[#049B56] dark:border-[#05FF85]/55 dark:text-[#05FF85]"
              >
                →
              </span>
            </div>
            <h3 className="mt-3 font-sans text-2xl font-bold leading-snug tracking-[0.02em] text-[#0C1013] dark:text-white xl:text-[1.75rem]">
              {copy.question}
            </h3>
            <p className="mt-2 font-sans text-[0.9375rem] leading-relaxed text-[#757472] dark:text-zinc-400">
              {copy.hint}
            </p>

            <div className="mt-5 flex flex-col gap-3 border-t border-zinc-200/90 pt-4 dark:border-white/10">
              <ProgressDots step={step} />
              <div className="flex gap-2">
                {onBack ? (
                  <button
                    type="button"
                    onClick={onBack}
                    className="flex-1 rounded-full border border-zinc-300 px-3 py-2.5 font-sans text-[13px] font-medium text-[#757472] transition hover:border-[#049B56]/45 hover:text-[#0C1013] dark:border-white/15 dark:text-zinc-400 dark:hover:border-white/30 dark:hover:text-white"
                  >
                    Back
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={onNext}
                  disabled={nextDisabled}
                  className="flex-[1.4] rounded-full bg-[#05FF85] px-3 py-2.5 font-sans text-[13px] font-semibold text-[#0C1013] transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  {nextLabel}
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {options.map((opt, i) => (
          <div
            key={opt.v}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={orbStyle(i, n, radiusPct)}
          >
            <OptionOrb
              opt={opt}
              index={i}
              compact={compact}
              selected={isSelected(opt.v)}
              onClick={() => onSelect(opt.v)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultView({
  state,
  onRestart,
}: {
  state: ConfigState;
  onRestart: () => void;
}) {
  const st = buildStack(state);
  const tl = buildTimeline(state);
  const an = buildArchNotes(state);
  const keys = Object.keys(st) as (keyof StackResult)[];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="mx-auto w-full max-w-[40rem] rounded-[1.35rem] border border-zinc-200/90 bg-white p-5 shadow-[0_16px_40px_-24px_rgba(12,16,19,0.28)] dark:border-white/10 dark:bg-[#141414] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.8)] sm:p-8"
    >
      <h3 className="font-sans text-2xl font-semibold tracking-tight text-[#0C1013] dark:text-white">
        Your recommended stack
      </h3>
      <p className="mt-1 mb-5 font-sans text-sm text-[#757472] dark:text-zinc-400">
        {state.type ? TYPE_LABELS[state.type] : ""} ·{" "}
        {state.scale ? SCALE_LABELS[state.scale] : ""} · {tl.w} weeks
      </p>

      <div className="mb-3 flex items-center justify-between rounded-[10px] border border-[#049B56]/35 bg-[#05FF85]/12 px-5 py-3.5 dark:border-[#05FF85]/35">
        <span className="font-sans text-sm text-[#049B56] dark:text-[#05FF85]/90">
          Estimated build time — 2 dedicated devs
        </span>
        <span className="font-mono text-[26px] font-semibold text-[#049B56] dark:text-[#05FF85]">
          {tl.w} weeks
        </span>
      </div>

      <div className="mb-2.5 rounded-[10px] border border-zinc-200/90 bg-[#F7F6F2] px-5 py-4 dark:border-white/10 dark:bg-white/[0.04]">
        <p className="mb-3.5 font-sans text-xs font-medium uppercase tracking-[0.08em] text-[#94928E] dark:text-zinc-500">
          Tech stack
        </p>
        {keys.map((k) => {
          const item = st[k];
          if (!item) return null;
          return (
            <div
              key={k}
              className="flex gap-3 border-b border-zinc-200/90 py-2.5 last:border-0 last:pb-0 dark:border-white/10"
            >
              <div className="w-20 shrink-0 pt-0.5 font-sans text-xs text-[#94928E] dark:text-zinc-500">
                {STACK_CATS[k]}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-mono text-sm font-medium text-[#0C1013] dark:text-zinc-100">
                  {item.v}
                </div>
                <div className="mt-1 font-sans text-xs leading-relaxed text-[#757472] dark:text-zinc-400">
                  {item.w}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mb-2.5 rounded-[10px] border border-zinc-200/90 bg-[#F7F6F2] px-5 py-4 dark:border-white/10 dark:bg-white/[0.04]">
        <p className="mb-3.5 font-sans text-xs font-medium uppercase tracking-[0.08em] text-[#94928E] dark:text-zinc-500">
          Timeline breakdown
        </p>
        {tl.phases.map((p) => (
          <div
            key={p.r + p.l}
            className="flex items-center gap-3 border-b border-zinc-200/90 py-2 last:border-0 dark:border-white/10"
          >
            <span className="min-w-[62px] rounded-md border border-zinc-300 bg-white px-2 py-0.5 text-center font-mono text-xs text-[#757472] dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-400">
              {p.r}
            </span>
            <span className="font-sans text-sm text-[#0C1013] dark:text-zinc-200">
              {p.l}
            </span>
          </div>
        ))}
      </div>

      {an.warnings.length > 0 ? (
        <div className="mb-2.5 rounded-[10px] border border-yellow-500/25 bg-yellow-500/[0.08] px-5 py-4">
          <p className="mb-3.5 font-sans text-xs font-medium uppercase tracking-[0.08em] text-[#d4a017]">
            {an.warnings.length > 1
              ? "Architecture warnings"
              : "Architecture warning"}
          </p>
          {an.warnings.map((n) => (
            <div
              key={n}
              className="flex gap-2.5 border-b border-yellow-500/25 py-2 last:border-0"
            >
              <span
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#d4a017]"
                aria-hidden
              />
              <p className="font-sans text-sm leading-relaxed text-[#d4a017]">
                {n}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      {an.notes.length > 0 ? (
        <div className="mb-2.5 rounded-[10px] border border-zinc-200/90 bg-[#F7F6F2] px-5 py-4 dark:border-white/10 dark:bg-white/[0.04]">
          <p className="mb-3.5 font-sans text-xs font-medium uppercase tracking-[0.08em] text-[#94928E] dark:text-zinc-500">
            Architecture notes
          </p>
          {an.notes.map((n) => (
            <div
              key={n}
              className="flex gap-2.5 border-b border-zinc-200/90 py-2 last:border-0 dark:border-white/10"
            >
              <span
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#05FF85]"
                aria-hidden
              />
              <p className="font-sans text-sm leading-relaxed text-[#757472] dark:text-zinc-400">
                {n}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <Link
          href="/contact"
          className="flex-1 rounded-full bg-[#05FF85] px-4 py-3 text-center font-sans text-sm font-semibold text-[#0C1013] transition hover:opacity-85"
        >
          Talk to Rank Orbit
        </Link>
        <button
          type="button"
          onClick={onRestart}
          className="flex-1 rounded-full border border-zinc-300 bg-transparent px-4 py-3 font-sans text-sm font-medium text-[#757472] transition hover:border-[#049B56]/45 hover:text-[#0C1013] dark:border-white/15 dark:text-zinc-400 dark:hover:border-white/30 dark:hover:text-white"
        >
          Start over
        </button>
      </div>
    </motion.div>
  );
}

export function ScopeConfigurator() {
  const [step, setStep] = useState<Step>(1);
  const [state, setState] = useState<ConfigState>(INITIAL);
  const stepMounted = useRef(false);

  /** Mobile only: bring the new step options back to the top after Next/Back. */
  useEffect(() => {
    if (!stepMounted.current) {
      stepMounted.current = true;
      return;
    }
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(max-width: 1023px)").matches) return;
    const el = document.getElementById("scope-configurator");
    if (!el) return;
    requestAnimationFrame(() => {
      scrollRootToElement(el, -100, "smooth");
    });
  }, [step]);

  const restart = () => {
    setState(INITIAL);
    setStep(1);
  };

  return (
    <section
      id="scope-configurator"
      className="relative w-full max-w-[100vw] scroll-mt-28 overflow-hidden bg-[#F7F6F2] py-16 dark:bg-[#050505] sm:py-20 md:py-24"
    >
      {/* Topographic lines */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18] dark:opacity-[0.12]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="scope-config-topo"
            width="240"
            height="180"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 90 C45 45, 90 135, 135 90 S210 45, 240 90"
              fill="none"
              stroke="#9ca3af"
              strokeWidth="0.75"
            />
            <path
              d="M0 125 C55 80, 100 170, 155 125 S220 80, 240 125"
              fill="none"
              stroke="#9ca3af"
              strokeWidth="0.55"
            />
            <path
              d="M0 55 C60 25, 105 100, 165 55 S225 25, 240 55"
              fill="none"
              stroke="#9ca3af"
              strokeWidth="0.45"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#scope-config-topo)" />
      </svg>

      <ScrollReveal
        className={`relative z-10 mx-auto flex w-full max-w-[100rem] flex-col gap-10 md:gap-12 ${sectionPaddingX.portfolio}`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="scope-configurator-heading"
            className="font-sans text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.12] tracking-[0.02em] text-[#0C1013] dark:text-white"
          >
            Scope{" "}
            <span className="text-[#94928E] dark:text-zinc-400">your build</span>
          </h2>
          <p className="mt-3 font-sans text-base leading-[1.65] text-[#757472] dark:text-zinc-400">
            Answer four short questions and get a recommended stack, timeline,
            and architecture notes to bring to a call.
          </p>
        </div>

        {step === 1 ? (
          <RadialQuestionStep
            key="step-1"
            step={1}
            options={TYPE_OPTS}
            isSelected={(v) => state.type === v}
            onSelect={(v) =>
              setState((s) => ({ ...s, type: v as BuildType }))
            }
            onNext={() => setStep(2)}
            nextDisabled={!state.type}
          />
        ) : null}

        {step === 2 ? (
          <RadialQuestionStep
            key="step-2"
            step={2}
            options={FEAT_OPTS}
            isSelected={(v) => state.feats.includes(v as Feature)}
            onSelect={(v) =>
              setState((s) => {
                const feat = v as Feature;
                const selected = s.feats.includes(feat);
                const feats = selected
                  ? s.feats.filter((f) => f !== feat)
                  : [...s.feats, feat];
                return { ...s, feats };
              })
            }
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
            nextDisabled={state.feats.length === 0}
          />
        ) : null}

        {step === 3 ? (
          <RadialQuestionStep
            key="step-3"
            step={3}
            options={SCALE_OPTS}
            isSelected={(v) => state.scale === v}
            onSelect={(v) =>
              setState((s) => ({ ...s, scale: v as Scale }))
            }
            onBack={() => setStep(2)}
            onNext={() => setStep(4)}
            nextDisabled={!state.scale}
          />
        ) : null}

        {step === 4 ? (
          <RadialQuestionStep
            key="step-4"
            step={4}
            options={TL_OPTS}
            isSelected={(v) => state.tl === v}
            onSelect={(v) =>
              setState((s) => ({ ...s, tl: v as Timeline }))
            }
            onBack={() => setStep(3)}
            onNext={() => setStep("R")}
            nextDisabled={!state.tl}
            nextLabel="Generate stack"
          />
        ) : null}

        {state.type && step !== 1 ? (
          <div className="mx-auto w-full max-w-[60rem] overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#0C1013] px-5 pt-6 pb-10 shadow-[0_24px_60px_-30px_rgba(12,16,19,0.6)] sm:px-10 sm:pt-8 sm:pb-12">
            <p className="flex items-center gap-2 font-sans text-[12px] font-semibold tracking-[0.16em] text-[#05FF85] uppercase">
              <span className="size-1.5 rounded-full bg-[#05FF85]" />
              Live sketch
            </p>
            <div className="mt-1 mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-sans text-[1.25rem] font-bold tracking-[-0.01em] text-white sm:text-[1.5rem]">
                {TYPE_LABELS[state.type]}
              </h3>
              <p className="font-sans text-[13px] text-white/55">
                {state.feats.length
                  ? `${state.feats.length} feature${state.feats.length === 1 ? "" : "s"} picked. Updates as you choose.`
                  : "Pick features to see them appear."}
              </p>
            </div>
            <ProductPreview
              appName={TYPE_LABELS[state.type]}
              features={[...state.feats].reverse().map(
                (feat): BuilderFeature => ({
                  id: feat,
                  label: FEAT_OPTS.find((o) => o.v === feat)?.title ?? feat,
                  hint: "",
                  widget: FEAT_WIDGET[feat],
                }),
              )}
              emptyText="Pick features to see your product take shape."
            />
          </div>
        ) : null}

        <AnimatePresence mode="wait">
          {step === "R" ? (
            <motion.div
              key="step-result"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: softEase }}
            >
              <ResultView state={state} onRestart={restart} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </ScrollReveal>
    </section>
  );
}
