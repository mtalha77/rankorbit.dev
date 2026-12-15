"use client";

import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { FloatingForm } from "@/components/FloatingForm";
import { Header } from "@/components/Header/Header";
import { MobileMenuProvider } from "@/components/Header/mobile-menu-context";
import { Iso27001FloatingWidget } from "@/components/Iso27001Widget";
import { ScrollProgressBar } from "@/components/ScrollProgressBar/ScrollProgressBar";
import {
  getScrollRoot,
  scrollRootTo,
  scrollRootToElement,
} from "@/components/SmoothScroll/scroll-root";
import { SmoothScroll } from "@/components/SmoothScroll/SmoothScroll";
import {
  clearScrollToSection,
  peekScrollToSection,
} from "@/components/PortfolioShell/scroll-to-section";
import { lenisOptions } from "@/lib/design/motion";

const HEADER_SCROLL_OFFSET = -88;
const MAX_SCROLL_ATTEMPTS = 30;

function ScrollOnRouteChange() {
  const pathname = usePathname();
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }

    const intent = peekScrollToSection();
    let cancelled = false;
    let attempts = 0;
    let lastTop = -1;
    let stableFrames = 0;
    let raf = 0;
    let timer = 0;

    const scrollTop = () => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
        return;
      }
      scrollRootTo(0, "auto");
    };

    if (!intent) {
      timer = window.setTimeout(scrollTop, 0);
      return () => {
        cancelled = true;
        window.clearTimeout(timer);
      };
    }

    const tryScroll = () => {
      if (cancelled) return;
      const current = lenisRef.current;
      const root = getScrollRoot();
      const el = document.getElementById(intent);

      if ((!current && !root) || !el) {
        if (attempts++ < MAX_SCROLL_ATTEMPTS) {
          raf = requestAnimationFrame(tryScroll);
        } else {
          clearScrollToSection();
          scrollTop();
        }
        return;
      }

      const top = el.offsetTop;
      if (top === lastTop && top > 0) stableFrames += 1;
      else {
        stableFrames = 0;
        lastTop = top;
      }

      if (stableFrames < 3 && attempts++ < MAX_SCROLL_ATTEMPTS) {
        raf = requestAnimationFrame(tryScroll);
        return;
      }

      clearScrollToSection();
      if (current) {
        current.scrollTo(el, {
          offset: HEADER_SCROLL_OFFSET,
          duration: lenisOptions.duration,
          easing: lenisOptions.easing,
        });
      } else {
        scrollRootToElement(el, HEADER_SCROLL_OFFSET, "smooth");
      }
    };

    timer = window.setTimeout(() => {
      raf = requestAnimationFrame(tryScroll);
    }, 100);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}

/**
 * Persistent portfolio chrome — Header + scroll root stay mounted across routes.
 * Desktop: Lenis. Mobile: native simple scroll.
 */
export function PortfolioShell({ children }: { children: React.ReactNode }) {
  return (
    <MobileMenuProvider>
      <main className="relative flex h-dvh max-h-dvh w-full max-w-[100vw] flex-col overflow-hidden bg-zinc-100 dark:bg-[#0a0a0a]">
        {/* Outside Lenis — fixed chrome stays on the real viewport (desktop + mobile). */}
        <ScrollProgressBar />
        <Header />
        <SmoothScroll className="flex-1">
          <ScrollOnRouteChange />
          {children}
        </SmoothScroll>
        <Iso27001FloatingWidget />
        <FloatingForm />
      </main>
    </MobileMenuProvider>
  );
}
