"use client";

import { useLayoutEffect, type ReactNode } from "react";
import { Header } from "@/components/Header/Header";
import { MobileMenuProvider } from "@/components/Header/mobile-menu-context";

/** Portfolio top bar + landing fonts (Geist + Archivo) for /book. */
export function BookShell({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.add("csd-active", "antialiased");
    return () => root.classList.remove("csd-active", "antialiased");
  }, []);

  return (
    <MobileMenuProvider>
      {/*
        Fixed-height scrollport (body is overflow:hidden).
        Landing.css sets height:100dvh + overflow-y:auto on .book-shell-root.
      */}
      <div className="csd-root book-shell-root relative h-dvh max-h-dvh overflow-x-hidden overflow-y-auto overscroll-contain bg-white antialiased dark:bg-[#0a0a0a]">
        <Header />
        {children}
      </div>
    </MobileMenuProvider>
  );
}
