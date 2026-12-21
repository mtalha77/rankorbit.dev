"use client";

import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { CtaButton } from "@/components/Header/CtaButton";
import { DesktopNav } from "@/components/Header/DesktopNav";
import { HeaderLogo } from "@/components/Header/HeaderLogo";
import { MenuTrigger, MobileNav } from "@/components/Header/MobileNav";
import { useMobileMenuControls } from "@/components/Header/mobile-menu-context";
import { SERVICE_SUBPAGE_SLUGS } from "@/components/DedicatedTeam/ServiceSubPage/content";
import { getScrollRoot } from "@/components/SmoothScroll/scroll-root";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";

/** Shared bar height — keep in sync with the fixed header row. */
export const HEADER_HEIGHT_CLASS =
  "h-[4.5rem] sm:h-[4.75rem] lg:h-20";

/** Top padding so page content clears the fixed header. */
export const HEADER_PAD_TOP_CLASS =
  "pt-[4.5rem] sm:pt-[4.75rem] lg:pt-20";

type HeaderProps = {
  /**
   * @deprecated Kept for call-site compatibility. Header is always fixed
   * and visually the same on every page.
   */
  overlay?: boolean;
};

/**
 * Portfolio header — fixed on the viewport (outside the Lenis scroll root).
 * Glass bar + nav pill chrome appear only after scroll.
 */
export function Header(_props: HeaderProps = {}) {
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { isMenuOpen, open: openMenu, close: closeMenu } =
    useMobileMenuControls();
  const [scrolled, setScrolled] = useState(false);

  const darkHeroAtTop = pathname === "/" || pathname === "/projects";
  const isDedicatedPage = pathname === "/dedicated-development-team";
  const isMvpPage = pathname === "/mvp-development";
  const isPhotoStudioHero =
    pathname === "/blog" || pathname.startsWith("/blog/");
  const isServiceSubPage = SERVICE_SUBPAGE_SLUGS.some(
    (slug) => pathname === `/${slug}` || pathname.endsWith(`/${slug}`),
  );
  /**
   * Dark full-bleed / photo heroes — keep light-mark chrome until scrolled.
   * Privacy / Terms stay editorial light heroes.
   */
  const isServiceStylePage =
    isDedicatedPage ||
    isMvpPage ||
    isPhotoStudioHero ||
    isServiceSubPage;
  const isBookPage =
    pathname === "/book" || pathname.startsWith("/book/");
  // Light pages + scrolled photo/service heroes — dark logo / contrast in day mode
  const lightHeaderChrome =
    mounted &&
    resolvedTheme === "light" &&
    (isBookPage ||
      (!darkHeroAtTop && !isServiceStylePage) ||
      scrolled);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    if (isMenuOpen) {
      window.addEventListener("keydown", handleEscape);
      return () => window.removeEventListener("keydown", handleEscape);
    }
  }, [isMenuOpen, closeMenu]);

  // Reset + track scroll on the portfolio scroll root (works with or without Lenis).
  useEffect(() => {
    setScrolled(false);

    let target: HTMLElement | Window | null = null;
    let raf = 0;

    const sync = () => {
      const root = getScrollRoot();
      const y = root?.scrollTop ?? 0;
      setScrolled(y > 16);
    };

    const attach = () => {
      const root = getScrollRoot();
      if (!root) {
        raf = requestAnimationFrame(attach);
        return;
      }
      target = root;
      sync();
      root.addEventListener("scroll", sync, { passive: true });
    };

    attach();
    return () => {
      cancelAnimationFrame(raf);
      target?.removeEventListener("scroll", sync);
    };
  }, [pathname]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 w-full",
          scrolled
            ? "border-b border-zinc-200/90 bg-[#F7F6F2]/88 shadow-[0_8px_28px_-18px_rgba(12,16,19,0.18)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0a0a]/75 dark:shadow-[0_8px_28px_-18px_rgba(0,0,0,0.55)]"
            : "border-b border-transparent bg-transparent shadow-none",
        ].join(" ")}
      >
        <div
          className={`mx-auto flex w-full min-w-0 max-w-[120rem] items-center gap-3 px-4 sm:gap-4 sm:px-8 lg:gap-6 lg:px-12 xl:px-16 ${HEADER_HEIGHT_CLASS}`}
        >
          <div className="min-w-0 shrink">
            <HeaderLogo forceLightMark={!lightHeaderChrome} />
          </div>

          <DesktopNav />

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
            {/* /book desktop: spacer + theme last (top-right). Mobile keeps theme → menu. */}
            {isBookPage ? (
              <span
                className="order-1 hidden h-[46px] min-w-[153px] shrink-0 lg:inline-flex"
                aria-hidden
              />
            ) : null}
            <div
              className={[
                isBookPage ? "order-1 lg:order-3" : "",
                // Mobile / tablet: always-on pill chrome (matches Menu + desktop nav)
                "rounded-full border border-zinc-300 bg-zinc-100 [&_button]:text-zinc-800 [&_button]:hover:opacity-90 dark:border-white/15 dark:bg-white/[0.08] dark:[&_button]:text-white",
                // Desktop: softer chip over the hero when the centered nav pill is visible
                lightHeaderChrome
                  ? "xl:border-transparent xl:bg-zinc-900/5"
                  : "xl:border-transparent xl:bg-white/10 xl:[&_button]:text-white",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <ThemeToggle />
            </div>
            {!isBookPage ? <CtaButton className="max-sm:hidden" /> : null}
            <MenuTrigger
              onOpen={openMenu}
              className={isBookPage ? "order-2" : undefined}
            />
          </div>
        </div>
      </header>

      <MobileNav open={isMenuOpen} onClose={closeMenu} />
    </>
  );
}
