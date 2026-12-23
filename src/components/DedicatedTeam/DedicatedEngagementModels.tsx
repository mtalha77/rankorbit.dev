"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeftRight,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DedicatedSectionHeading } from "@/components/DedicatedTeam/DedicatedSectionHeading";
import { DEDICATED_ENGAGEMENT } from "@/components/DedicatedTeam/content";
import { ScrollReveal } from "@/components/DedicatedTeam/ScrollReveal";
import { sectionPaddingX } from "@/lib/design";

const MODEL_ICONS: readonly LucideIcon[] = [Users, UserPlus, ArrowLeftRight];

const MODEL_TRAITS: readonly (readonly string[])[] = [
  ["Product area ownership", "Technical leadership", "Ongoing releases"],
  ["Senior engineers", "Your tools and workflows", "Flexible capacity"],
  ["Core product development", "Documentation", "Handoff to your team"],
];

type Hotspot = {
  id: string;
  label: string;
  detail: string;
  /** Percent positions inside the image stage */
  x: number;
  y: number;
};

type ModelMeta = {
  image: string;
  hotspots: readonly Hotspot[];
  fit: string;
};

const MODEL_META: readonly ModelMeta[] = [
  {
    image: "/dedicated/engagement/engagement-pod.jpg",
    fit: "A technical lead coordinates development, code reviews, testing, and releases. Your product owner sets priorities while the same engineers carry the work forward across releases. This model fits an ongoing roadmap with enough work for a full team.",
    hotspots: [
      {
        id: "lead",
        label: "Technical leadership",
        detail:
          "A tech lead runs code reviews, testing, and releases while your product owner sets priorities.",
        x: 28,
        y: 42,
      },
      {
        id: "squad",
        label: "Product area ownership",
        detail:
          "One team stays on a product area and carries the work forward release after release.",
        x: 58,
        y: 48,
      },
      {
        id: "roadmap",
        label: "Ongoing releases",
        detail:
          "The same engineers keep shipping as the roadmap moves, so nothing resets each cycle.",
        x: 72,
        y: 28,
      },
    ],
  },
  {
    image: "/dedicated/engagement/engagement-augment.jpg",
    fit: "A senior React, Node.js, or Python developer joins your existing team, works from your backlog, and follows your review process. This model fits when your technical lead can direct the work and needs help delivering features or tackling an integration.",
    hotspots: [
      {
        id: "seat",
        label: "Senior engineers",
        detail:
          "A senior React, Node.js, or Python developer joins where your team needs extra capacity.",
        x: 36,
        y: 46,
      },
      {
        id: "process",
        label: "Your tools and workflows",
        detail:
          "They work from your backlog and follow your review process, not a separate one of ours.",
        x: 62,
        y: 38,
      },
      {
        id: "flex",
        label: "Flexible capacity",
        detail:
          "Add help for a feature push or a tricky integration, then scale back when the load eases.",
        x: 78,
        y: 58,
      },
    ],
  },
  {
    image: "/dedicated/engagement/engagement-transfer.jpg",
    fit: "We build the core workflows, document how to run and deploy the software, and walk your engineers through the codebase. This model fits when you need a team to build the foundation and plan to maintain the product in-house.",
    hotspots: [
      {
        id: "build",
        label: "Core product development",
        detail:
          "We get the core workflows running so you have a solid product to take over.",
        x: 32,
        y: 50,
      },
      {
        id: "docs",
        label: "Documentation",
        detail:
          "We document how to run and deploy the software, so your team is not guessing later.",
        x: 55,
        y: 36,
      },
      {
        id: "handoff",
        label: "Handoff to your team",
        detail:
          "We walk your engineers through the codebase before they take ownership in-house.",
        x: 74,
        y: 52,
      },
    ],
  },
];

type ModelItem = {
  title: string;
  description: string;
  Icon: LucideIcon;
  traits: readonly string[];
  meta: ModelMeta;
};

const MODELS: ModelItem[] = DEDICATED_ENGAGEMENT.models.map((model, index) => ({
  ...model,
  Icon: MODEL_ICONS[index] ?? Users,
  traits: MODEL_TRAITS[index] ?? [],
  meta: MODEL_META[index]!,
}));

export function DedicatedEngagementModels() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(0);
  const reduceMotion = useReducedMotion() ?? false;
  const active = MODELS[activeIndex]!;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setActiveHotspot(0);
  }, [activeIndex]);

  const hotspot = active.meta.hotspots[activeHotspot]!;

  return (
    <section
      ref={sectionRef}
      id="engagement-models"
      aria-labelledby="dedicated-engagement-heading"
      className="relative w-full max-w-[100vw] overflow-hidden bg-white py-16 dark:bg-[#0d0d0d] sm:py-20 md:py-24"
    >
      <div
        className={`relative mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
      >
        <div
          className={`grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.45fr)] lg:gap-8 xl:gap-10 ${
            inView ? "opacity-100" : "opacity-0"
          } transition-opacity duration-700`}
        >
          {/* Left — heading + model rail beside the image */}
          <div className="relative flex flex-col gap-6 sm:gap-7 lg:gap-8">
            <ScrollReveal>
              <DedicatedSectionHeading
                badge={DEDICATED_ENGAGEMENT.badge}
                title={DEDICATED_ENGAGEMENT.title}
                description={DEDICATED_ENGAGEMENT.description}
                titleId="dedicated-engagement-heading"
                stackedTitle
              />
            </ScrollReveal>

            <div className="flex flex-col gap-3">
            {MODELS.map((model, index) => {
              const isActive = activeIndex === index;
              const RailIcon = model.Icon;
              return (
                <button
                  key={model.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={`group relative z-10 flex w-full items-center gap-3 rounded-[1.75rem] border px-3.5 py-3 text-left transition-[border-color,background-color,box-shadow] duration-300 sm:gap-3.5 sm:px-4 sm:py-3.5 ${
                    isActive
                      ? "border-[#05FF85]/45 bg-[#F7F6F2] shadow-[0_16px_36px_-22px_rgba(5,255,133,0.28)] dark:border-[#05FF85]/35 dark:bg-[#141414]"
                      : "border-zinc-200/80 bg-transparent hover:border-[#05FF85]/30 hover:bg-[#F7F6F2]/60 dark:border-white/10 dark:hover:bg-white/[0.03]"
                  }`}
                >
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 sm:size-10 ${
                      isActive
                        ? "border-[#05FF85] bg-[#0C1013] text-[#05FF85]"
                        : "border-zinc-300 bg-white text-[#049B56] dark:border-white/15 dark:bg-[#0C1013] dark:text-[#05FF85]"
                    }`}
                  >
                    <RailIcon
                      aria-hidden
                      className="size-4 sm:size-5"
                      strokeWidth={1.75}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block font-sans text-base font-bold leading-snug tracking-[0.03em] transition-colors duration-300 sm:text-lg ${
                        isActive
                          ? "text-[#22211F] dark:text-white"
                          : "text-[#555] dark:text-zinc-300"
                      }`}
                    >
                      {model.title}
                    </span>
                    <span
                      className={`mt-1 block font-sans text-sm leading-snug transition-colors duration-300 ${
                        isActive
                          ? "text-[#757472] dark:text-zinc-400"
                          : "text-[#999] dark:text-zinc-500"
                      }`}
                    >
                      {model.traits.join(" · ")}
                    </span>
                  </span>
                </button>
              );
            })}
            </div>
          </div>

          {/* Image stage + interactive hotspots */}
          <div className="relative min-h-[28rem] overflow-hidden rounded-[1.75rem] border border-zinc-200/80 sm:min-h-[32rem] lg:min-h-[36rem] dark:border-white/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.title}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
              >
                <Image
                  src={active.meta.image}
                  alt="" aria-hidden
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-center"
                  priority={activeIndex === 0}
                />
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden
              className="absolute inset-0 bg-[#0C1013]/20"
            />
            {/* Soft black wash at bottom for text */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#0C1013] via-[#0C1013]/75 to-transparent"
            />

            {/* Hotspot pins */}
            {active.meta.hotspots.map((pin, pinIndex) => {
              const isOn = activeHotspot === pinIndex;
              return (
                <button
                  key={pin.id}
                  type="button"
                  aria-label={pin.label}
                  aria-pressed={isOn}
                  onClick={() => setActiveHotspot(pinIndex)}
                  onMouseEnter={() => setActiveHotspot(pinIndex)}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                >
                  <span
                    className={`relative flex size-9 items-center justify-center rounded-full border-2 transition-all duration-300 sm:size-10 ${
                      isOn
                        ? "scale-110 border-white bg-[#05FF85] text-[#0C1013] shadow-[0_0_0_6px_rgba(5,255,133,0.28)]"
                        : "border-[#05FF85] bg-[#0C1013]/70 text-[#05FF85] hover:scale-105"
                    }`}
                  >
                    <span className="font-sans text-xs font-bold">
                      0{pinIndex + 1}
                    </span>
                    {!isOn ? (
                      <span
                        aria-hidden
                        className="absolute inset-0 animate-ping rounded-full bg-[#05FF85]/35"
                      />
                    ) : null}
                  </span>
                </button>
              );
            })}

            {/* Text at bottom — no container, sits on gradient */}
            <div className="absolute inset-x-0 bottom-0 z-30 px-4 pb-4 pt-10 sm:px-6 sm:pb-5 lg:px-8 lg:pb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${active.title}-${hotspot.id}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#05FF85]">
                    {hotspot.label}
                  </p>
                  <p className="mt-1.5 max-w-3xl font-sans text-2xl font-bold leading-snug text-white sm:text-3xl md:text-[2rem]">
                    {hotspot.detail}
                  </p>
                  <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-white/70 sm:text-base">
                    {active.description} {active.meta.fit}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
