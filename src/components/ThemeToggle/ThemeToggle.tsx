"use client";

import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

/** Icon-only control: Sun while dark (tap → light), Moon while light (tap → dark). */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <span className="inline-flex h-8 w-8 shrink-0" aria-hidden />;
  }

  /** `resolvedTheme` can be undefined briefly; default matches `ThemeProvider` defaultTheme */
  const isDark = resolvedTheme !== "light";

  // Toggle squash: the icon squashes down on press, then springs back as the other icon.
  return (
    <motion.button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      whileTap={reduce ? undefined : { scaleY: 0.72, scaleX: 1.18 }}
      transition={{ type: "spring", stiffness: 520, damping: 18 }}
      className="inline-flex shrink-0 cursor-pointer touch-manipulation items-center justify-center p-2 text-zinc-700 transition-opacity hover:opacity-80 dark:text-zinc-200 dark:hover:opacity-90"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "sun" : "moon"}
          className="inline-flex"
          initial={reduce ? false : { scaleY: 0.2, scaleX: 1.4, rotate: -90, opacity: 0 }}
          animate={{ scaleY: 1, scaleX: 1, rotate: 0, opacity: 1 }}
          exit={reduce ? undefined : { scaleY: 0.2, scaleX: 1.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
        >
          {isDark ? <Sun className="h-5 w-5" strokeWidth={2} aria-hidden /> : <Moon className="h-5 w-5" strokeWidth={2} aria-hidden />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
