"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

/** Icon-only control: Sun while dark (tap → light), Moon while light (tap → dark). */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <span className="inline-flex h-8 w-8 shrink-0" aria-hidden />;
  }

  /** `resolvedTheme` can be undefined briefly; default matches `ThemeProvider` defaultTheme */
  const isDark = resolvedTheme !== "light";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center p-2 text-zinc-700 transition-opacity hover:opacity-80 dark:text-zinc-200 dark:hover:opacity-90"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? <Sun className="h-5 w-5" strokeWidth={2} aria-hidden /> : <Moon className="h-5 w-5" strokeWidth={2} aria-hidden />}
    </button>
  );
}
