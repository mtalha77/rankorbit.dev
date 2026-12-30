"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { HeaderLogo } from "@/components/Header/HeaderLogo";
import { NavItem } from "@/components/Header/NavItem";
import {
  PRIMARY_NAV_LINKS,
  SECONDARY_NAV_LINKS,
  isServicePath,
  type NavLink,
} from "@/components/Header/nav-links";

function isActivePath(pathname: string, href: string) {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

function CloseIcon() {
  return (
    <div className="flex flex-col items-center gap-0.5" aria-hidden>
      <div className="flex gap-0.5">
        <span className="h-2 w-0.5 rounded-full bg-white" />
        <span className="h-2 w-0.5 rounded-full bg-white" />
      </div>
      <span className="h-2 w-0.5 rounded-full bg-white" />
    </div>
  );
}

function MobileServiceChild({
  child,
  onClose,
}: {
  child: NavLink;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const active = isActivePath(pathname, child.href);
  const nested = child.children ?? [];
  const nestedActive = nested.some((item) => isActivePath(pathname, item.href));
  const [nestedOpen, setNestedOpen] = useState(true);

  if (nested.length === 0) {
    return (
      <li>
        <Link
          href={child.href}
          onClick={onClose}
          className={[
            "group/mobile-item relative flex min-h-11 cursor-pointer items-center gap-3 overflow-hidden rounded-xl px-3.5 py-2.5 font-sans text-base tracking-[-0.01em] transition-[color,background-color,padding] duration-300 sm:min-h-12 sm:text-lg",
            active
              ? "bg-white text-[#0C1013]"
              : "text-white/75 hover:bg-[#05FF85]/12 hover:pl-4 hover:text-white",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05FF85]/55",
          ].join(" ")}
        >
          <span
            className={[
              "absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[#05FF85] transition-[opacity,transform] duration-300",
              active
                ? "opacity-100"
                : "scale-y-50 opacity-0 group-hover/mobile-item:scale-y-100 group-hover/mobile-item:opacity-100",
            ].join(" ")}
            aria-hidden
          />
          <span className="relative z-10 flex-1">{child.label}</span>
        </Link>
      </li>
    );
  }

  return (
    <li className="rounded-xl border border-white/10 bg-white/[0.03]">
      <div className="flex items-stretch">
        <Link
          href={child.href}
          onClick={onClose}
          className={[
            "relative flex min-h-11 flex-1 cursor-pointer items-center px-3.5 py-2.5 font-sans text-base tracking-[-0.01em] transition-colors duration-300 sm:min-h-12 sm:text-lg",
            active || nestedActive
              ? "text-[#05FF85]"
              : "text-white/80 hover:text-white",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05FF85]/55",
          ].join(" ")}
        >
          {child.label}
        </Link>
        <button
          type="button"
          aria-expanded={nestedOpen}
          aria-label={`${nestedOpen ? "Collapse" : "Expand"} ${child.label} pages`}
          onClick={() => setNestedOpen((prev) => !prev)}
          className="flex min-h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-white/70 transition hover:text-white sm:min-h-12"
        >
          <svg
            viewBox="0 0 12 12"
            className={`size-3 transition-transform duration-200 ${nestedOpen ? "rotate-180" : ""}`}
            fill="none"
            aria-hidden
          >
            <path
              d="M2.5 4.25L6 7.75L9.5 4.25"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          nestedOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="mb-1.5 flex flex-col gap-1 px-1.5 pb-1.5">
            {nested.map((item) => {
              const itemActive = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={[
                      "group/nested relative flex min-h-10 cursor-pointer items-center overflow-hidden rounded-lg px-3 py-2 font-sans text-sm tracking-[-0.01em] transition-[color,background-color,padding] duration-300 sm:text-base",
                      itemActive
                        ? "bg-white text-[#0C1013]"
                        : "text-white/70 hover:bg-[#05FF85]/12 hover:pl-3.5 hover:text-white",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05FF85]/55",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "absolute left-0 top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-r-full bg-[#05FF85] transition-[opacity,transform] duration-300",
                        itemActive
                          ? "opacity-100"
                          : "scale-y-50 opacity-0 group-hover/nested:scale-y-100 group-hover/nested:opacity-100",
                      ].join(" ")}
                      aria-hidden
                    />
                    <span className="relative z-10 flex flex-col">
                      <span>{item.label}</span>
                      {item.description ? (
                        <span
                          className={`text-xs leading-snug ${itemActive ? "text-[#0C1013]/60" : "text-white/45"}`}
                        >
                          {item.description}
                        </span>
                      ) : null}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </li>
  );
}

function MobileServicesGroup({
  link,
  onClose,
}: {
  link: NavLink;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const groupActive = isServicePath(pathname);
  const [expanded, setExpanded] = useState(groupActive);
  const children = link.children ?? [];

  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        className={[
          "flex w-full min-h-12 cursor-pointer items-center justify-between py-3.5 text-left font-serif text-lg font-normal transition sm:min-h-14 sm:text-xl",
          groupActive ? "text-[#05FF85]" : "text-white hover:text-[#05FF85]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05FF85]/55",
        ].join(" ")}
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <span>{link.label}</span>
        <span
          className={[
            "inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] transition-transform duration-200",
            expanded ? "rotate-180" : "",
          ].join(" ")}
          aria-hidden
        >
          <svg viewBox="0 0 12 12" className="size-3" fill="none">
            <path
              d="M2.5 4.25L6 7.75L9.5 4.25"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="mb-3 flex flex-col gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5">
            {children.map((child) => (
              <MobileServiceChild
                key={child.href}
                child={child}
                onClose={onClose}
              />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0a0a0a]/95 backdrop-blur-xl transition-[opacity,visibility] duration-300 ${
        open
          ? "pointer-events-auto visible opacity-100"
          : "pointer-events-none invisible opacity-0"
      }`}
      aria-hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <div className="flex h-full w-full flex-col pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)]">
        <div className="flex items-center justify-between px-4 py-4 sm:px-6">
          <HeaderLogo variant="drawer" onNavigate={onClose} />
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-11 cursor-pointer items-center gap-2 font-sans text-xs font-medium uppercase tracking-wide text-white transition hover:opacity-80"
            aria-label="Close menu"
          >
            Close
            <CloseIcon />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-auto overscroll-contain px-4 py-2 sm:px-6">
          <p className="mb-2 font-sans text-[10px] font-medium uppercase tracking-widest text-zinc-500">
            Navigation
          </p>
          <nav className="space-y-0">
            {PRIMARY_NAV_LINKS.map((link) =>
              link.children?.length ? (
                <MobileServicesGroup
                  key={link.label}
                  link={link}
                  onClose={onClose}
                />
              ) : (
                <NavItem
                  key={link.label}
                  link={link}
                  variant="drawer"
                  active={isActivePath(pathname, link.href)}
                  onNavigate={onClose}
                />
              ),
            )}
          </nav>

          <p className="mt-8 mb-2 font-sans text-[10px] font-medium uppercase tracking-widest text-zinc-500">
            More
          </p>
          <nav>
            {SECONDARY_NAV_LINKS.filter((l) => l.label !== "Book a Call").map(
              (link) => (
                <NavItem
                  key={link.label}
                  link={link}
                  variant="drawer"
                  active={isActivePath(pathname, link.href)}
                  onNavigate={onClose}
                />
              ),
            )}
          </nav>
        </div>
      </div>
    </div>
  );
}

export function MenuTrigger({
  onOpen,
  className,
}: {
  onOpen: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={[
        "flex min-h-11 shrink-0 cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-zinc-300 bg-zinc-100 px-3 py-1.5 font-sans text-[11px] font-medium uppercase tracking-wide text-zinc-800 transition hover:bg-zinc-200 dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/[0.14] xl:hidden",
        className ?? "",
      ].join(" ")}
      aria-label="Open menu"
    >
      Menu
      <span className="flex items-center gap-1" aria-hidden>
        <span className="h-2.5 w-0.5 rounded-full bg-zinc-800 dark:bg-white" />
        <span className="h-2.5 w-0.5 rounded-full bg-zinc-800 dark:bg-white" />
        <span className="mx-0.5 h-2.5 w-0.5 rounded-full bg-zinc-800 dark:bg-white" />
        <span className="h-2.5 w-0.5 rounded-full bg-zinc-800 dark:bg-white" />
      </span>
    </button>
  );
}
