"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FOOTER_NAV_LINKS, FOOTER_SERVICE_LINKS } from "@/components/Footer/footer-content";

function isActivePath(pathname: string, href: string) {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Minimal Figma bottom link row — muted links with green hover / current page.
 */
export function FooterNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Footer" className="w-full">
      <ul aria-label="Services" className="mx-auto mb-3 flex w-full max-w-[52rem] flex-wrap items-center justify-center gap-x-5 gap-y-2.5 sm:gap-x-6 md:gap-x-7 lg:gap-x-8">
        {FOOTER_SERVICE_LINKS.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`font-sans text-[0.8125rem] font-normal tracking-[-0.01em] transition-colors duration-200 sm:text-[0.875rem] ${
                  active
                    ? "text-[#00C36D] dark:text-[#05FF85]"
                    : "text-[#8A8A8A] hover:text-[#00C36D] dark:text-zinc-500 dark:hover:text-[#05FF85]"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <ul className="mx-auto flex w-full max-w-[52rem] flex-wrap items-center justify-center gap-x-5 gap-y-2.5 sm:gap-x-6 md:gap-x-7 lg:gap-x-8">
        {FOOTER_NAV_LINKS.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`font-sans text-[0.8125rem] font-normal tracking-[-0.01em] transition-colors duration-200 sm:text-[0.875rem] ${
                  active
                    ? "text-[#00C36D] dark:text-[#05FF85]"
                    : "text-[#8A8A8A] hover:text-[#00C36D] dark:text-zinc-500 dark:hover:text-[#05FF85]"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
