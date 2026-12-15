import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons/ArrowIcon";

type PrimaryCtaLinkProps = {
  href: string;
  children: ReactNode;
  /** Applied to the outer wrapper (e.g. `mt-8`). */
  className?: string;
  /** Tighter padding + type for secondary placements (e.g. Schedule Meeting). */
  variant?: "default" | "compact";
};

/** Outline CTA — same hover language as contact “Send message” (border + text #04E885). */
export function PrimaryCtaLink({ href, children, className, variant = "default" }: PrimaryCtaLinkProps) {
  const compact = variant === "compact";

  const linkClass = [
    "group inline-flex w-fit max-w-full shrink-0 items-center gap-2 rounded-full border border-zinc-400 bg-transparent font-sans font-medium uppercase tracking-wide text-zinc-900 shadow-none transition-colors duration-200 hover:border-[#04E885] hover:text-[#04E885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#04E885]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-100 dark:border-white/30 dark:text-white dark:focus-visible:ring-offset-[#0a0a0a] dark:hover:border-[#04E885] dark:hover:text-[#04E885]",
    compact
      ? "gap-1.5 px-4 py-1.5 text-[11px] leading-tight sm:px-5 sm:py-2 sm:text-xs"
      : "gap-2 px-6 py-2 text-sm sm:px-8",
  ].join(" ");

  return (
    <div className={className}>
      <Link href={href} className={linkClass}>
        {children}
        <span
          className={[
            "inline-flex shrink-0 items-center justify-center rounded-full border border-zinc-400 bg-transparent text-zinc-900 transition-colors duration-200 group-hover:border-[#04E885] group-hover:text-[#04E885] dark:border-white/30 dark:text-white dark:group-hover:border-[#04E885] dark:group-hover:text-[#04E885]",
            compact ? "h-4 w-4" : "h-5 w-5",
          ].join(" ")}
          aria-hidden
        >
          <ArrowIcon className={compact ? "h-3 w-3 shrink-0" : undefined} />
        </span>
      </Link>
    </div>
  );
}
