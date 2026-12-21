"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  CalendarDays,
  CheckSquare,
  CreditCard,
  FileText,
  LayoutGrid,
  MapPin,
  MessageCircle,
  Sparkles,
  Table2,
  UserRound,
  Video,
  type LucideIcon,
} from "lucide-react";
import type { BuilderFeature, WidgetKind } from "@/lib/industry-builder";

/**
 * Live product preview for the industries scope builder.
 * A laptop and a phone frame whose screens are assembled from the features the visitor picks.
 * Everything inside the frames is sized in `em`, and the frame sets its font size from its own
 * width (container query units), so the mockup scales cleanly at any size.
 */

const ICONS: Record<WidgetKind, LucideIcon> = {
  video: Video,
  calendar: CalendarDays,
  form: FileText,
  payments: CreditCard,
  chat: MessageCircle,
  chart: BarChart3,
  table: Table2,
  cards: LayoutGrid,
  map: MapPin,
  checklist: CheckSquare,
  profile: UserRound,
  ai: Sparkles,
};

const line = "h-[0.5em] rounded-full bg-[#0C1013]/10";

function WidgetBody({ kind }: { kind: WidgetKind }) {
  switch (kind) {
    case "video":
      return (
        <div className="relative h-full overflow-hidden rounded-[0.6em] bg-[#0C1013]">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-[3.4em] items-center justify-center rounded-full bg-white/10">
              <UserRound className="size-[1.8em] text-white/70" />
            </span>
          </div>
          <span className="absolute top-[0.5em] right-[0.5em] h-[2.2em] w-[1.8em] rounded-[0.3em] bg-white/15" />
          <div className="absolute inset-x-0 bottom-[0.5em] flex justify-center gap-[0.4em]">
            <span className="size-[1.1em] rounded-full bg-white/25" />
            <span className="size-[1.1em] rounded-full bg-[#FF5A5A]" />
            <span className="size-[1.1em] rounded-full bg-white/25" />
          </div>
        </div>
      );
    case "calendar":
      return (
        <div className="grid h-full grid-cols-7 gap-[0.25em]">
          {Array.from({ length: 21 }).map((_, i) => (
            <span
              key={i}
              className={`rounded-[0.25em] ${
                i === 9 ? "bg-[#05FF85]" : i === 4 || i === 16 ? "bg-[#05FF85]/30" : "bg-[#0C1013]/[0.06]"
              }`}
            />
          ))}
        </div>
      );
    case "form":
      return (
        <div className="flex h-full flex-col justify-between">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-[0.25em]">
              <span className={`${line} w-[30%]`} />
              <span className="h-[1.3em] rounded-[0.35em] border border-[#0C1013]/10 bg-white" />
            </div>
          ))}
        </div>
      );
    case "payments":
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex h-[58%] flex-col justify-between rounded-[0.6em] bg-gradient-to-br from-[#0C1013] to-[#1D3A2C] p-[0.6em]">
            <span className="h-[0.9em] w-[1.3em] rounded-[0.2em] bg-[#05FF85]/80" />
            <span className="h-[0.45em] w-[70%] rounded-full bg-white/40" />
          </div>
          <div className="flex items-center justify-between">
            <span className={`${line} w-[40%]`} />
            <span className="rounded-full bg-[#05FF85] px-[0.7em] py-[0.25em] text-[0.7em] font-semibold text-[#0C1013]">
              Pay
            </span>
          </div>
        </div>
      );
    case "chat":
      return (
        <div className="flex h-full flex-col justify-end gap-[0.4em]">
          <span className="h-[1.3em] w-[62%] rounded-[0.6em] rounded-bl-[0.1em] bg-[#0C1013]/[0.07]" />
          <span className="h-[1.3em] w-[48%] self-end rounded-[0.6em] rounded-br-[0.1em] bg-[#05FF85]/70" />
          <span className="h-[1.3em] w-[70%] rounded-[0.6em] rounded-bl-[0.1em] bg-[#0C1013]/[0.07]" />
        </div>
      );
    case "chart":
      return (
        <div className="flex h-full items-end gap-[0.35em]">
          {[38, 62, 46, 80, 58, 94, 70].map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-t-[0.25em] ${i === 5 ? "bg-[#05FF85]" : "bg-[#0C1013]/15"}`}
            />
          ))}
        </div>
      );
    case "table":
      return (
        <div className="flex h-full flex-col justify-between">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-[0.4em]">
              <span className={`${line} w-[32%]`} />
              <span className={`${line} flex-1`} />
              <span
                className={`h-[0.6em] w-[1.6em] rounded-full ${i % 2 ? "bg-[#0C1013]/10" : "bg-[#05FF85]/60"}`}
              />
            </div>
          ))}
        </div>
      );
    case "cards":
      return (
        <div className="grid h-full grid-cols-3 gap-[0.4em]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-[0.3em]">
              <span className="flex-1 rounded-[0.4em] bg-gradient-to-br from-[#05FF85]/35 to-[#0C1013]/10" />
              <span className={`${line} w-[80%]`} />
              <span className={`${line} w-[50%]`} />
            </div>
          ))}
        </div>
      );
    case "map":
      return (
        <div className="relative h-full overflow-hidden rounded-[0.6em] bg-[#E9F3EE]">
          <span className="absolute top-[35%] left-0 h-[0.25em] w-full -rotate-6 bg-white" />
          <span className="absolute top-0 left-[60%] h-full w-[0.25em] rotate-12 bg-white" />
          {[
            ["22%", "28%"],
            ["55%", "62%"],
            ["30%", "74%"],
          ].map(([top, left]) => (
            <MapPin key={top} style={{ top, left }} className="absolute size-[1.3em] fill-[#05FF85] text-[#0C1013]" />
          ))}
        </div>
      );
    case "checklist":
      return (
        <div className="flex h-full flex-col justify-between">
          {[true, true, false, false].map((done, i) => (
            <div key={i} className="flex items-center gap-[0.45em]">
              <span
                className={`size-[0.85em] shrink-0 rounded-[0.2em] ${
                  done ? "bg-[#05FF85]" : "border border-[#0C1013]/25"
                }`}
              />
              <span className={`${line} ${i % 2 ? "w-[55%]" : "w-[75%]"}`} />
            </div>
          ))}
        </div>
      );
    case "profile":
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center gap-[0.5em]">
            <span className="flex size-[2em] items-center justify-center rounded-full bg-[#05FF85]/40">
              <UserRound className="size-[1.1em] text-[#0C1013]" />
            </span>
            <div className="flex flex-1 flex-col gap-[0.3em]">
              <span className={`${line} w-[60%]`} />
              <span className={`${line} w-[35%]`} />
            </div>
          </div>
          <span className={`${line} w-full`} />
          <span className={`${line} w-[80%]`} />
          <span className={`${line} w-[65%]`} />
        </div>
      );
    case "ai":
      return (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center gap-[0.4em] rounded-[0.5em] border border-[#05FF85] bg-[#05FF85]/10 px-[0.5em] py-[0.35em]">
            <Sparkles className="size-[0.9em] text-[#0C1013]" />
            <span className={`${line} flex-1`} />
          </div>
          <span className={`${line} w-full`} />
          <span className={`${line} w-[85%]`} />
          <span className={`${line} w-[55%]`} />
        </div>
      );
  }
}

function Widget({ feature, compact = false }: { feature: BuilderFeature; compact?: boolean }) {
  const Icon = ICONS[feature.widget];
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className={`flex flex-col rounded-[0.8em] border border-[#0C1013]/[0.07] bg-white p-[0.7em] shadow-[0_0.3em_0.9em_-0.5em_rgba(12,16,19,0.35)] ${
        compact ? "h-[7.2em]" : "h-[8.2em]"
      }`}
    >
      <div className="mb-[0.5em] flex items-center gap-[0.4em]">
        <Icon className="size-[1em] shrink-0 text-[#049B56]" />
        <span className="truncate text-[0.82em] leading-none font-semibold text-[#0C1013]">{feature.label}</span>
      </div>
      <div className="min-h-0 flex-1">
        <WidgetBody kind={feature.widget} />
      </div>
    </motion.div>
  );
}

function EmptyScreen({ text }: { text: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-[0.8em] px-[2em] text-center">
      <span className="flex size-[3em] items-center justify-center rounded-full bg-[#05FF85]/25">
        <Sparkles className="size-[1.5em] text-[#049B56]" />
      </span>
      <p className="text-[1em] leading-snug font-medium text-[#555555]">{text}</p>
    </div>
  );
}

export function ProductPreview({
  appName,
  features,
  emptyText,
}: {
  appName: string;
  features: readonly BuilderFeature[];
  emptyText: string;
}) {
  const laptopFeatures = features.slice(0, 6);
  const phoneFeatures = features.slice(0, 2);
  const extra = features.length - laptopFeatures.length;

  return (
    <div data-light className="relative w-full" style={{ containerType: "inline-size" }} aria-hidden>
      {/* Laptop */}
      <div className="w-[76%]" style={{ fontSize: "1.5cqw" }}>
        <div className="rounded-t-[1.1em] border-[0.45em] border-[#22262A] bg-[#22262A] shadow-[0_2em_4em_-2em_rgba(0,0,0,0.9)]">
          <div className="flex aspect-[16/10] overflow-hidden rounded-[0.5em] bg-[#F5F7F6]">
            {/* sidebar */}
            <div className="flex w-[24%] shrink-0 flex-col gap-[0.5em] bg-[#0C1013] p-[0.8em]">
              <div className="mb-[0.5em] flex items-center gap-[0.4em]">
                <span className="size-[0.9em] rounded-[0.25em] bg-[#05FF85]" />
                <span className="truncate text-[0.8em] font-semibold text-white">{appName}</span>
              </div>
              <AnimatePresence initial={false}>
                {features.slice(0, 8).map((f, i) => {
                  const Icon = ICONS[f.widget];
                  return (
                    <motion.div
                      key={f.id}
                      layout
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      className={`flex items-center gap-[0.45em] rounded-[0.4em] px-[0.5em] py-[0.35em] ${
                        i === 0 ? "bg-white/10" : ""
                      }`}
                    >
                      <Icon className={`size-[0.9em] shrink-0 ${i === 0 ? "text-[#05FF85]" : "text-white/55"}`} />
                      <span className={`truncate text-[0.72em] ${i === 0 ? "text-white" : "text-white/60"}`}>
                        {f.label}
                      </span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
            {/* main */}
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center justify-between border-b border-[#0C1013]/[0.07] bg-white px-[1em] py-[0.6em]">
                <span className="h-[1.2em] w-[38%] rounded-full bg-[#0C1013]/[0.06]" />
                <div className="flex items-center gap-[0.5em]">
                  {extra > 0 ? (
                    <span className="rounded-full bg-[#05FF85]/25 px-[0.6em] py-[0.2em] text-[0.7em] font-semibold text-[#0C1013]">
                      +{extra} more
                    </span>
                  ) : null}
                  <span className="size-[1.4em] rounded-full bg-[#05FF85]/50" />
                </div>
              </div>
              <div className="min-h-0 flex-1 p-[0.9em]">
                {laptopFeatures.length ? (
                  <div className="grid grid-cols-3 gap-[0.7em]">
                    <AnimatePresence initial={false} mode="popLayout">
                      {laptopFeatures.map((f) => (
                        <Widget key={f.id} feature={f} />
                      ))}
                    </AnimatePresence>
                  </div>
                ) : (
                  <EmptyScreen text={emptyText} />
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto h-[0.7em] w-[112%] -translate-x-[5.4%] rounded-b-[0.9em] bg-gradient-to-b from-[#3A3F44] to-[#1B1E21]" />
      </div>

      {/* Phone */}
      <div className="absolute right-0 bottom-[-3%] w-[21.5%]" style={{ fontSize: "1.45cqw" }}>
        <div className="rounded-[1.9em] border-[0.4em] border-[#22262A] bg-[#22262A] shadow-[0_1.6em_3em_-1.4em_rgba(0,0,0,0.9)]">
          <div className="flex aspect-[9/18.5] flex-col overflow-hidden rounded-[1.5em] bg-[#F5F7F6]">
            <div className="flex items-center justify-between bg-[#0C1013] px-[0.9em] pt-[1.3em] pb-[0.7em]">
              <span className="truncate text-[0.8em] font-semibold text-white">{appName}</span>
              <span className="size-[1em] shrink-0 rounded-full bg-[#05FF85]" />
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-[0.6em] p-[0.7em]">
              {phoneFeatures.length ? (
                <AnimatePresence initial={false} mode="popLayout">
                  {phoneFeatures.map((f) => (
                    <Widget key={f.id} feature={f} compact />
                  ))}
                </AnimatePresence>
              ) : (
                <div className="flex flex-1 flex-col gap-[0.5em]">
                  <span className={`${line} w-[60%]`} />
                  <span className={`${line} w-[85%]`} />
                  <span className={`${line} w-[45%]`} />
                </div>
              )}
            </div>
            <div className="flex justify-around border-t border-[#0C1013]/[0.07] bg-white py-[0.6em]">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={`size-[0.9em] rounded-full ${i === 0 ? "bg-[#05FF85]" : "bg-[#0C1013]/15"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
