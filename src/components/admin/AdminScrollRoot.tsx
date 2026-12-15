import type { ReactNode } from "react";

/** Own scroll container for /admin only — site root stays overflow:hidden for Lenis. */
export function AdminScrollRoot({ children }: { children: ReactNode }) {
  return (
    <div
      data-admin-scroll-root
      className="fixed inset-0 z-[60] overflow-x-hidden overflow-y-auto bg-[#0a0a0a] text-white"
    >
      {children}
    </div>
  );
}
