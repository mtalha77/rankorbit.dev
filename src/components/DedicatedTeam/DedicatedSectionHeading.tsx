import type { ReactNode } from "react";

type DedicatedSectionHeadingProps = {
  badge?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  titleId?: string;
  /**
   * Dedicated page uses Process-style open titles.
   * ServiceSubPage keeps snug (previous style).
   */
  titleTracking?: "open" | "snug";
  /** Force light text when the section sits on a dark surface. */
  tone?: "light" | "dark";
  /**
   * Split multi-word titles into two lines (primary / muted),
   * matching Case Studies “See all / Case Studies”.
   */
  stackedTitle?: boolean;
};

/** Split a multi-word title for the Case Studies-style stacked heading. */
export function splitStackedTitle(
  title: string,
): { top: string; bottom: string } | null {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length < 2) return null;
  const mid = Math.max(1, Math.floor(words.length / 2));
  return {
    top: words.slice(0, mid).join(" "),
    bottom: words.slice(mid).join(" "),
  };
}

/** Shared badge + title + optional description. */
export function DedicatedSectionHeading({
  badge,
  title,
  description,
  align,
  titleId,
  titleTracking = "open",
  tone = "light",
  stackedTitle = false,
}: DedicatedSectionHeadingProps) {
  const isProcessStyle = titleTracking === "open";
  const onDark = tone === "dark";
  // Process titles stay left unless centered is asked for; snug defaults to center.
  const centered = (align ?? (isProcessStyle ? "left" : "center")) === "center";

  const stacked =
    stackedTitle && typeof title === "string"
      ? splitStackedTitle(title)
      : null;

  const renderTitle = () => {
    if (!stacked) return title;
    return (
      <>
        <span
          className={`block ${
            onDark ? "text-white" : "text-[#0C1013] dark:text-white"
          }`}
        >
          {stacked.top}
        </span>
        <span className="block text-[#B0AEA8] dark:text-zinc-500">
          {stacked.bottom}
        </span>
      </>
    );
  };

  if (isProcessStyle) {
    return (
      <div
        className={
          centered
            ? "flex w-full max-w-[100rem] flex-col items-center text-center"
            : "flex w-full max-w-[100rem] flex-col"
        }
      >
        <h2
          id={titleId}
          className={`font-sans text-[clamp(2.25rem,6vw,4rem)] font-bold uppercase leading-[0.95] tracking-[0.04em] ${
            stacked
              ? ""
              : onDark
                ? "text-white"
                : "text-[#0C1013] dark:text-white"
          }`}
        >
          {renderTitle()}
        </h2>
        {description ? (
          <p
            className={`mt-5 max-w-2xl font-sans text-base font-normal leading-[1.65] tracking-[-0.01em] sm:mt-6 sm:text-lg md:text-xl ${
              onDark ? "text-zinc-400" : "text-[#757472] dark:text-zinc-400"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={
        centered
          ? "mx-auto flex w-full max-w-3xl flex-col items-center text-center"
          : "flex max-w-3xl flex-col"
      }
    >
      {badge ? (
        <p
          className={[
            "inline-flex h-8 items-center gap-2 rounded-full border px-5 font-sans text-sm font-medium leading-none tracking-[-0.01em] sm:h-9 sm:px-6 sm:text-base",
            onDark
              ? "border-white/40 bg-transparent text-white"
              : "border-zinc-300 bg-white/70 text-[#22211F] dark:border-white/40 dark:bg-transparent dark:text-white",
            centered ? "" : "self-start",
          ].join(" ")}
        >
          <span
            className="size-1.5 shrink-0 rounded-full bg-[#05FF85] sm:size-2"
            aria-hidden
          />
          {badge}
        </p>
      ) : null}
      <h2
        id={titleId}
        className={[
          "font-sans text-[1.75rem] font-bold leading-[1.15] tracking-[0.02em] sm:text-[2.25rem] md:text-[2.75rem]",
          stacked
            ? ""
            : onDark
              ? "text-white"
              : "text-[#22211F] dark:text-white",
          badge ? "mt-5 sm:mt-6" : "",
        ].join(" ")}
      >
        {renderTitle()}
      </h2>
      {description ? (
        <p
          className={`mt-4 max-w-2xl font-sans text-base font-normal leading-[1.65] tracking-[-0.01em] sm:text-lg md:text-xl ${
            onDark ? "text-zinc-400" : "text-[#757472] dark:text-zinc-400"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
