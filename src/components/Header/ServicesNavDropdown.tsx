"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import {
  SERVICE_MEGA_GROUPS,
  isServicePath,
  type NavLink,
} from "@/components/Header/nav-links";

/**
 * Desktop Services menu —
 * one panel under the trigger with groups of links; follows the light or dark theme.
 */
export function ServicesNavDropdown() {
  const pathname = usePathname();
  const groupActive = isServicePath(pathname);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const closeMenu = () => {
    clearCloseTimer();
    setPinned(false);
    setOpen(false);
  };

  const openMenu = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const scheduleClose = () => {
    if (pinned) return;
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
    }, 140);
  };

  const togglePinned = () => {
    clearCloseTimer();
    if (open && pinned) {
      closeMenu();
      return;
    }
    setPinned(true);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        closeMenu();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, pinned]);

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(
    () => () => {
      clearCloseTimer();
    },
    [],
  );

  return (
    <div
      ref={rootRef}
      className="relative inline-flex w-fit"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className={[
          "group/trigger relative inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full text-[15px] leading-none font-medium tracking-[-0.01em] whitespace-nowrap transition-[color,background-color,transform] duration-300 sm:text-base lg:text-[16.5px]",
          groupActive
            ? "h-9 px-7 text-white sm:h-10 sm:px-9 lg:h-11 lg:px-11"
            : [
                "h-10 px-4 text-zinc-600 sm:h-11 sm:px-5 lg:h-12 lg:px-6",
                "hover:bg-zinc-950/[0.06] hover:text-zinc-950",
                "dark:text-white/80 dark:hover:bg-white/[0.1] dark:hover:text-white",
                open
                  ? "bg-zinc-950/[0.06] text-zinc-950 dark:bg-white/[0.1] dark:text-white"
                  : "",
              ].join(" "),
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05FF85]/55",
        ].join(" ")}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
        onClick={togglePinned}
      >
        {groupActive ? (
          <span
            className="absolute inset-0 z-0 rounded-full bg-[#0C1013] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            aria-hidden
          />
        ) : null}
        <span className="relative z-10">Services</span>
        <svg
          viewBox="0 0 12 12"
          className={[
            "relative z-10 size-3 shrink-0 transition-transform duration-300 ease-out",
            open ? "rotate-180" : "group-hover/trigger:translate-y-px",
          ].join(" ")}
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

      <div
        id={menuId}
        role="navigation"
        aria-label="Services"
        className={[
          // Origin-aware: the panel grows out of its trigger (top-left), not from its own centre.
          "absolute top-full left-0 z-50 origin-top-left pt-2.5 transition-[opacity,visibility,transform] duration-300 ease-[cubic-bezier(0.2,0.9,0.25,1.15)]",
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible pointer-events-none -translate-y-1 scale-[0.92] opacity-0",
        ].join(" ")}
      >
        <div className="w-[min(58rem,calc(100vw-3rem))] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_24px_48px_-18px_rgba(12,16,19,0.28)] dark:border-white/10 dark:bg-[#0C1013] dark:shadow-[0_24px_48px_-18px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-4 divide-x divide-zinc-200 p-2 dark:divide-white/[0.09]">
            {SERVICE_MEGA_GROUPS.map((group) => (
              <div key={group.title} className="px-2 py-2">
                <p className="flex items-center gap-2 px-3 pb-2.5 pt-1.5 font-sans text-xs font-bold uppercase tracking-[0.06em] whitespace-nowrap text-[#047A45] dark:text-[#05FF85]">
                  <span className="size-1.5 shrink-0 rounded-full bg-[#049B56] dark:bg-[#05FF85]" aria-hidden />
                  {group.title}
                </p>
                <ul className="flex flex-col gap-0.5">
                  {group.items.map((item) => (
                    <SubserviceLink
                      key={item.label}
                      item={item}
                      pathname={pathname}
                      onNavigate={closeMenu}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link
            href="/scope"
            onClick={closeMenu}
            className="group/scope flex items-center justify-between gap-4 border-t border-zinc-200 bg-zinc-50 px-7 py-3.5 font-sans text-[15px] text-zinc-700 transition-colors hover:bg-[#049B56]/10 hover:text-zinc-950 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-white/80 dark:hover:bg-[#05FF85]/10 dark:hover:text-white"
          >
            <span>
              Not sure which one fits?{" "}
              <span className="font-semibold text-zinc-950 dark:text-white">
                Sketch your scope and get a plan in minutes
              </span>
            </span>
            <span
              className="text-[#049B56] transition-transform duration-300 group-hover/scope:translate-x-1 dark:text-[#05FF85]"
              aria-hidden
            >
              &rarr;
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

function SubserviceLink({
  item,
  pathname,
  onNavigate,
}: {
  item: NavLink;
  pathname: string;
  onNavigate: () => void;
}) {
  const active = pathname === item.href;

  return (
    <li>
      <Link
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={[
          "group/item block cursor-pointer rounded-xl px-3 py-2.5 transition-colors duration-200",
          active
            ? "bg-zinc-100 dark:bg-white/[0.09]"
            : "hover:bg-zinc-100 dark:hover:bg-white/[0.08]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05FF85]/55",
        ].join(" ")}
      >
        <span className="flex items-center gap-1.5 font-sans text-base font-semibold leading-tight tracking-[-0.01em] text-zinc-950 dark:text-white">
          {item.label}
          <span
            className="-translate-x-1 text-[#049B56] opacity-0 dark:text-[#05FF85] transition-[opacity,transform] duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
            aria-hidden
          >
            &rarr;
          </span>
        </span>
        {item.description ? (
          <span className="mt-1 block font-sans text-sm leading-snug text-zinc-600 dark:text-white/75">
            {item.description}
          </span>
        ) : null}
      </Link>
    </li>
  );
}
