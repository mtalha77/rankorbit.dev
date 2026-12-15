"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Children,
  isValidElement,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";

type MobileCardCarouselProps = {
  children: ReactNode;
  /** Desktop (sm+) grid classes — gap + column breakpoints. */
  className: string;
  as?: "ul" | "ol" | "div";
  /** Optional class on the outer wrapper (e.g. mt-8). */
  wrapperClassName?: string;
};

function slideFromChild(child: ReactElement, key: string | number) {
  const props = child.props as {
    className?: string;
    style?: CSSProperties;
    children?: ReactNode;
  };

  // Avoid <li> outside a list on the mobile track.
  if (child.type === "li") {
    return (
      <div key={key} className={`flex h-full flex-col ${props.className ?? ""}`} style={props.style}>
        {props.children}
      </div>
    );
  }

  return (
    <div key={key} className="flex h-full flex-col">
      {child}
    </div>
  );
}

/**
 * Mobile: one card at a time with arrow controls + smooth slide.
 * All slides stay mounted so the rail height matches the tallest card.
 * sm+: original grid layout, unchanged.
 */
export function MobileCardCarousel({
  children,
  className,
  as: Tag = "ul",
  wrapperClassName,
}: MobileCardCarouselProps) {
  const slides = Children.toArray(children).filter(isValidElement) as ReactElement[];
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const go = (dir: -1 | 1) => {
    if (count < 2) return;
    setIndex((current) => (current + dir + count) % count);
  };

  return (
    <div className={wrapperClassName}>
      <div className="sm:hidden">
        <div className="overflow-hidden">
          <motion.div
            className="flex items-stretch will-change-transform"
            animate={{ x: `${-index * 100}%` }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 180,
                    damping: 26,
                    mass: 0.9,
                  }
            }
          >
            {slides.map((slide, i) => (
              <div
                key={slide.key ?? i}
                className="flex w-full shrink-0 flex-col self-stretch"
                aria-hidden={i !== index}
              >
                <div className="flex h-full flex-col [&>*]:h-full [&>*]:flex-1">
                  {slideFromChild(slide, slide.key ?? i)}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {count > 1 ? (
          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous card"
              onClick={() => go(-1)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-[#0C1013] transition-[background-color,border-color,transform,color] duration-300 active:scale-95 dark:border-white/20 dark:bg-[#141414] dark:text-white"
            >
              <ChevronLeft className="size-5" strokeWidth={2} />
            </button>
            <p
              aria-live="polite"
              className="min-w-[3.75rem] text-center font-sans text-sm font-medium tracking-[0.04em] text-[#757472] dark:text-zinc-400"
            >
              {index + 1} / {count}
            </p>
            <button
              type="button"
              aria-label="Next card"
              onClick={() => go(1)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-zinc-300 bg-white text-[#0C1013] transition-[background-color,border-color,transform,color] duration-300 active:scale-95 dark:border-white/20 dark:bg-[#141414] dark:text-white"
            >
              <ChevronRight className="size-5" strokeWidth={2} />
            </button>
          </div>
        ) : null}
      </div>

      <Tag className={`hidden sm:grid ${className}`}>{children}</Tag>
    </div>
  );
}
