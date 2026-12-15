"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type MobileMenuContextValue = {
  isMenuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
};

const MobileMenuContext = createContext<MobileMenuContextValue | null>(null);

export function MobileMenuProvider({ children }: { children: ReactNode }) {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const value = useMemo(
    () => ({ isMenuOpen, setMenuOpen }),
    [isMenuOpen],
  );
  return (
    <MobileMenuContext.Provider value={value}>
      {children}
    </MobileMenuContext.Provider>
  );
}

export function useMobileMenu() {
  const ctx = useContext(MobileMenuContext);
  return (
    ctx ?? {
      isMenuOpen: false,
      setMenuOpen: (() => undefined) as (open: boolean) => void,
    }
  );
}

/** Stable open/close helpers for Header. */
export function useMobileMenuControls() {
  const { isMenuOpen, setMenuOpen } = useMobileMenu();
  const open = useCallback(() => setMenuOpen(true), [setMenuOpen]);
  const close = useCallback(() => setMenuOpen(false), [setMenuOpen]);
  return { isMenuOpen, open, close, setMenuOpen };
}
