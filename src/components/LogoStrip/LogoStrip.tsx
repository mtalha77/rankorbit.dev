"use client";

import type { ComponentType } from "react";
import {
  FigmaIcon,
  FlutterFlowIcon,
  FlutterIcon,
  PythonIcon,
  ReactIcon,
  WebflowIcon,
  WordPressIcon,
} from "./tech-logos";

type LogoConfig = { name: string; Icon: ComponentType };

const LOGOS: LogoConfig[] = [
  { name: "WordPress", Icon: WordPressIcon },
  { name: "Webflow", Icon: WebflowIcon },
  { name: "ReactJS", Icon: ReactIcon },
  { name: "Python", Icon: PythonIcon },
  { name: "Flutterflow", Icon: FlutterFlowIcon },
  { name: "Flutter", Icon: FlutterIcon },
  { name: "Figma", Icon: FigmaIcon },
];

function LogoItem({ name, Icon }: LogoConfig) {
  return (
    <div className="group flex shrink-0 items-center justify-center px-3 py-1.5 sm:px-4">
      <div className="relative flex items-center gap-2 transition-transform duration-300 group-hover:scale-105">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-900/10 opacity-70 transition-all duration-300 group-hover:opacity-100 dark:bg-white/15">
          <Icon />
        </span>
        <span className="whitespace-nowrap font-sans text-[11px] font-medium leading-tight tracking-tight text-zinc-800 opacity-70 transition-all duration-300 group-hover:opacity-100 dark:text-white sm:text-xs">
          {name}
        </span>
      </div>
    </div>
  );
}

function MarqueeSegment({ copyId, duplicate }: { copyId: string; duplicate?: boolean }) {
  return (
    <div className="flex shrink-0 gap-2" aria-hidden={duplicate ? true : undefined}>
      {LOGOS.map((logo) => (
        <LogoItem key={`${logo.name}-${copyId}`} {...logo} />
      ))}
    </div>
  );
}

const MARQUEE_SEGMENT_COUNT = 8;
const MARQUEE_DURATION_SEC = 40 * (MARQUEE_SEGMENT_COUNT / 2);

export function LogoStrip() {
  return (
    <section className="relative w-full overflow-hidden border-t border-zinc-200 bg-zinc-50/95 pt-0 pb-4 backdrop-blur-sm dark:border-white/10 dark:bg-[#0a0a0a]/95 sm:py-4">
      <div
        className="flex w-max will-change-transform"
        style={{
          animation: `marquee ${MARQUEE_DURATION_SEC}s linear infinite`,
        }}
      >
        {Array.from({ length: MARQUEE_SEGMENT_COUNT }, (_, i) => (
          <MarqueeSegment key={i} copyId={String(i)} duplicate={i > 0} />
        ))}
      </div>
    </section>
  );
}
