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
 * one panel under the trigger with three groups of links.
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
        <div className="w-max rounded-xl border border-white/10 bg-[#0C1013]/98 px-2 py-3 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.75)] backdrop-blur-xl">
          <div className="grid grid-cols-3 gap-x-3">
            {SERVICE_MEGA_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="px-3.5 pb-1.5 pt-1 font-sans text-[11px] font-medium uppercase tracking-widest text-[#05FF85]/80">
                  {group.title}
                </p>
                <ul className="flex flex-col">
                  {group.items.map((item) => (
                    <SubserviceLink
                      key={item.href}
                      item={item}
                      pathname={pathname}
                      onNavigate={closeMenu}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </div>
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
  const active =
    pathname === item.href || pathname.startsWith(`${item.href}/`);

  return (
    <li>
      <Link
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={[
          "block cursor-pointer whitespace-nowrap px-3.5 py-2.5 font-sans text-[15px] font-medium leading-none tracking-[-0.01em] transition-colors sm:text-base lg:text-[16.5px]",
          active ? "text-white" : "text-white/70 hover:text-white",
        ].join(" ")}
      >
        {item.label}
      </Link>
    </li>
  );
}
