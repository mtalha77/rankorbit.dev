"use client";

import { LayoutGroup } from "framer-motion";
import { usePathname } from "next/navigation";
import { NavItem } from "@/components/Header/NavItem";
import { ServicesNavDropdown } from "@/components/Header/ServicesNavDropdown";
import {
  PRIMARY_NAV_LINKS,
  isServicePath,
} from "@/components/Header/nav-links";

function isActivePath(pathname: string, href: string) {
  // In-page home anchors (e.g. About → /#about) are not route actives
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Primary nav — sits inside the header bar (not a separate floating layer).
 * LayoutGroup keeps the active pill sliding smoothly across route changes.
 */
export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="hidden min-w-0 flex-1 items-center justify-center xl:flex"
    >
      <LayoutGroup id="primary-nav">
        <ul className="inline-flex h-12 max-w-full items-center justify-center gap-3 rounded-full border border-zinc-200 bg-zinc-100/90 px-3.5 dark:border-white/15 dark:bg-white/[0.08] sm:h-[3.25rem] sm:gap-4 sm:px-4 lg:h-14 lg:gap-5 lg:px-5">
          {PRIMARY_NAV_LINKS.map((link) => (
            <li key={link.href + link.label}>
              {link.children?.length ? (
                <ServicesNavDropdown />
              ) : (
                <NavItem
                  link={link}
                  active={
                    link.label === "Services"
                      ? isServicePath(pathname)
                      : isActivePath(pathname, link.href)
                  }
                />
              )}
            </li>
          ))}
        </ul>
      </LayoutGroup>
    </nav>
  );
}
