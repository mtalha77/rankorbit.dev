"use client";

import { IndustriesThemeToggle } from "@/components/custom-software/industries-theme";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useOptionalHireConnect } from "@/components/custom-software/hire-connect-provider";
import { scrollLandingTo } from "@/components/custom-software/landing-scroll";
import { useScopeForm } from "@/components/custom-software/scope-form";

const allLinks = [
  { href: "#services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#case-studies", label: "Case studies" },
  { href: "#why-rankorbit", label: "Why rankorbit.dev" },
  { href: "#faqs", label: "FAQs" },
];

function scrollToSection(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
  const target = document.getElementById(href.slice(1));
  const scroller = document.querySelector<HTMLElement>("[data-csd-scroll]");
  if (!target || !scroller) return;
  event.preventDefault();
  const headerOffset = 88;
  const top =
    target.getBoundingClientRect().top -
    scroller.getBoundingClientRect().top +
    scroller.scrollTop -
    headerOffset;
  if (!scrollLandingTo(top)) {
    scroller.scrollTo({ top, behavior: "instant" });
  }
  event.currentTarget.blur();
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname);
  }
}

function Logo({ className }: { className?: string }) {
  // On /industries the dark theme swaps this for the light wordmark in brand.css.
  return (
    <Image
      src="/custom-software/logo-mark.png"
      alt="rankorbit.dev"
      width={3580}
      height={420}
      priority
      className={className}
    />
  );
}

export function SiteHeader() {
  const openScopeForm = useScopeForm();
  const openHireConnect = useOptionalHireConnect();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  function openLeadForm() {
    if (pathname.startsWith("/hire-developers") && openHireConnect) {
      openHireConnect();
      return;
    }
    openScopeForm();
  }
  const links = useMemo(() => {
    if (pathname.startsWith("/industries")) {
      return allLinks.map((link) => {
        if (link.href === "#services") {
          return { href: "/custom-software-development#services", label: "Services" };
        }
        if (link.href === "/industries") {
          return { href: "#industries", label: "Industries" };
        }
        return link;
      });
    }
    if (!pathname.startsWith("/hire-developers")) return allLinks;
    const hire = allLinks.filter(
      (link) => link.href !== "#services" && link.href !== "/industries",
    );
    const howIndex = hire.findIndex((link) => link.href === "#how-it-works");
    hire.splice(
      howIndex + 1,
      0,
      { href: "#our-team", label: "Our Team" },
      { href: "/industries", label: "Industries" },
    );
    return hire;
  }, [pathname]);

  useEffect(() => {
    setMounted(true);
    const clearHash = () => {
      if (!window.location.hash) return;
      history.replaceState(null, "", window.location.pathname + window.location.search);
    };
    const timers = [600, 900].map((delay) => window.setTimeout(clearHash, delay));
    window.addEventListener("hashchange", clearHash);
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("hashchange", clearHash);
    };
  }, []);

  if (!mounted) return null;

  return createPortal(
    <header className="fixed inset-x-0 top-3 z-30 px-4 sm:px-6">
      <div className="relative mx-auto flex h-[52px] max-w-7xl items-center justify-between rounded-full bg-white pr-1.5 pl-3 shadow-[0_8px_30px_rgba(12,16,19,0.08)] sm:h-14 sm:pr-2 sm:pl-5">
        <Link href="/" aria-label="Rank Orbit Dev home" className="shrink-0">
          <Logo className="h-[18px] w-auto sm:h-6" />
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex">
          {links.map((link) => {
            const className =
              "csd-nav-link relative inline-grid cursor-pointer text-[14.5px] whitespace-nowrap outline-none";
            const label = (
              <>
                <span className="invisible col-start-1 row-start-1 font-semibold" aria-hidden>
                  {link.label}
                </span>
                <span className="csd-nav-link-label col-start-1 row-start-1">
                  {link.label}
                </span>
              </>
            );
            if (!link.href.startsWith("#")) {
              return (
                <Link key={link.href} href={link.href} className={className}>
                  {label}
                </Link>
              );
            }
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => scrollToSection(event, link.href)}
                className={className}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
        {pathname.startsWith("/industries") || pathname.startsWith("/vibe-code-rescue") ? <IndustriesThemeToggle /> : null}
        <span className="csd-call-ring relative inline-flex shrink-0 rounded-full p-[2px]">
          <button
            type="button"
            onClick={openLeadForm}
            className="relative z-10 inline-flex h-9 cursor-pointer items-center rounded-full bg-[#0C1013] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#05FF85] hover:text-[#0C1013] sm:h-10 sm:px-5 sm:text-[14px]"
          >
            Book a call
          </button>
        </span>
        </div>
      </div>
    </header>,
    document.querySelector(".csd-root") ?? document.body,
  );
}
