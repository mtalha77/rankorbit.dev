"use client";

import { useLenis } from "lenis/react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { NavLink } from "@/components/Header/nav-links";
import {
  clearScrollToSection,
  setScrollToSection,
} from "@/components/PortfolioShell/scroll-to-section";
import { scrollRootToElement } from "@/components/SmoothScroll/scroll-root";
import { lenisOptions } from "@/lib/design/motion";

type NavItemProps = {
  link: NavLink;
  active?: boolean;
  onNavigate?: () => void;
  /** Desktop glass pill vs mobile drawer list */
  variant?: "pill" | "drawer";
};

const HEADER_SCROLL_OFFSET = -88;

function parseHashHref(href: string) {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return null;
  const path = href.slice(0, hashIndex) || "/";
  const hash = href.slice(hashIndex + 1);
  return { path, hash };
}

function scrollToSection(
  lenis: ReturnType<typeof useLenis>,
  hash: string,
) {
  const el = document.getElementById(hash);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, {
      offset: HEADER_SCROLL_OFFSET,
      duration: lenisOptions.duration,
      easing: lenisOptions.easing,
    });
    return;
  }
  scrollRootToElement(el, HEADER_SCROLL_OFFSET, "smooth");
}

export function NavItem({
  link,
  active = false,
  onNavigate,
  variant = "pill",
}: NavItemProps) {
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();
  const parsed = parseHashHref(link.href);
  // Path-only href — never put #hash in the URL (avoids native jump + stuck refresh)
  const navHref = parsed ? parsed.path : link.href;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (link.external) {
      onNavigate?.();
      return;
    }

    if (!parsed) {
      // Plain route: drop any leftover section intent
      clearScrollToSection();
      onNavigate?.();
      return;
    }

    event.preventDefault();
    onNavigate?.();

    const onTargetPath =
      parsed.path === "/"
        ? pathname === "/"
        : pathname === parsed.path || pathname.startsWith(`${parsed.path}/`);

    if (onTargetPath) {
      clearScrollToSection();
      scrollToSection(lenis, parsed.hash);
      return;
    }

    setScrollToSection(parsed.hash);
    router.push(parsed.path);
  };

  if (variant === "drawer") {
    const className = [
      "block cursor-pointer border-b border-white/10 py-3.5 font-serif text-lg font-normal transition sm:text-xl",
      active
        ? "text-[#05FF85]"
        : "text-white hover:text-[#05FF85]",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05FF85]/55",
    ].join(" ");

    if (link.external) {
      return (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
          onClick={onNavigate}
        >
          {link.label}
        </a>
      );
    }

    return (
      <Link href={navHref} className={className} onClick={handleClick}>
        {link.label}
      </Link>
    );
  }

  const className = [
    "relative inline-flex cursor-pointer items-center justify-center rounded-full text-[15px] leading-none font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-500 sm:text-base lg:text-[16.5px]",
    active
      ? "h-9 px-9 text-white sm:h-10 sm:px-11 lg:h-11 lg:px-14"
      : "h-10 px-4 text-zinc-600 hover:text-zinc-950 dark:text-white/80 dark:hover:text-white sm:h-11 sm:px-5 lg:h-12 lg:px-6",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05FF85]/55",
  ].join(" ");

  const content = (
    <>
      {active ? (
        <motion.span
          layoutId="primary-nav-active-pill"
          className="absolute inset-0 z-0 rounded-full bg-[#0C1013] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          transition={{ type: "spring", stiffness: 180, damping: 28, mass: 1.15 }}
        />
      ) : null}
      <span className="relative z-10">{link.label}</span>
    </>
  );

  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onNavigate}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={navHref} className={className} onClick={handleClick}>
      {content}
    </Link>
  );
}
