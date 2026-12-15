"use client";

import { useLayoutEffect } from "react";
import { ScopeFormProvider } from "@/components/custom-software/scope-form";

export function LandingShell({
  children,
  className,
  bookPath = "/custom-software-development/book",
}: {
  children: React.ReactNode;
  className: string;
  bookPath?: string;
}) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const classes = className.split(/\s+/).filter(Boolean);
    root.classList.add("csd-active", ...classes);
    return () => root.classList.remove("csd-active", ...classes);
  }, [className]);

  return (
    <div className={`csd-root ${className}`}>
      <ScopeFormProvider bookPath={bookPath}>{children}</ScopeFormProvider>
    </div>
  );
}
