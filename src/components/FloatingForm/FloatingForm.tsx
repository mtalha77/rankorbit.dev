"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMobileMenu } from "@/components/Header/mobile-menu-context";

/**
 * Fixed bottom-right Contact us — hidden on contact page and when mobile menu is open.
 */
export function FloatingForm() {
  const pathname = usePathname();
  const { isMenuOpen } = useMobileMenu();

  if (
    pathname === "/contact" ||
    pathname.startsWith("/contact/") ||
    isMenuOpen
  ) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex flex-col items-end sm:bottom-8 sm:right-6">
      <motion.div
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        className="pointer-events-auto"
      >
        <Link
          href="/contact"
          aria-label="Contact us"
          className="cssbuttons-io cssbuttons-io-bright inline-flex h-9 items-center gap-1.5 px-3 font-sans text-[0.75rem] font-semibold tracking-[-0.015em] shadow-[0_8px_20px_rgba(5,255,133,0.35)] sm:h-12 sm:gap-2 sm:px-5 sm:text-[0.875rem] sm:shadow-[0_10px_28px_rgba(5,255,133,0.4)]"
        >
          <span className="gap-1.5 sm:gap-2">
            <ChatIcon />
            Contact us
          </span>
        </Link>
      </motion.div>
    </div>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 sm:size-[1.125rem]" fill="none" aria-hidden>
      <path
        d="M5 6.5A2.5 2.5 0 017.5 4h9A2.5 2.5 0 0119 6.5v6A2.5 2.5 0 0116.5 15H10l-4 3.5V6.5z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}
