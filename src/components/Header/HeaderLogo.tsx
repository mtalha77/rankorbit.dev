"use client";

import { useLenis } from "lenis/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { scrollRootTo } from "@/components/SmoothScroll/scroll-root";

type HeaderLogoProps = {
  /** Larger mark used inside the mobile drawer */
  variant?: "bar" | "drawer";
  onNavigate?: () => void;
  /** Force light mark (e.g. header over dark hero video) */
  forceLightMark?: boolean;
};

/**
 * Wordmark: dark mark on white (light) header, light mark on dark header / drawer.
 * Always navigates to the homepage.
 */
export function HeaderLogo({
  variant = "bar",
  onNavigate,
  forceLightMark = false,
}: HeaderLogoProps) {
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const useDarkMark =
    !forceLightMark &&
    variant === "bar" &&
    mounted &&
    resolvedTheme === "light";
  const logoSrc = useDarkMark
    ? "/custom-software/logo-mark.png"
    : "/custom-software/logo-mark-light.png";

  const sizeClass =
    variant === "drawer"
      ? "h-8 w-auto max-w-[min(100%,220px)] object-contain object-left sm:h-9"
      : "h-6 w-auto max-w-[170px] object-contain object-left sm:h-7 sm:max-w-[200px] md:h-8 md:max-w-[220px]";

  const goHome = () => {
    onNavigate?.();
    if (pathname === "/") {
      if (lenis) lenis.scrollTo(0, { duration: 0.9 });
      else scrollRootTo(0, "smooth");
      return;
    }
    router.push("/");
  };

  return (
    <Link
      href="/"
      aria-label="Rank Orbit Dev home"
      onClick={(e) => {
        e.preventDefault();
        goHome();
      }}
      className="group relative z-10 flex shrink-0 cursor-pointer items-center rounded-lg outline-none transition duration-200 focus-visible:ring-2 focus-visible:ring-[#05FF85]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
    >
      <Image
        src={logoSrc}
        alt="rankorbit.dev"
        width={3580}
        height={420}
        priority
        className={`${sizeClass} pointer-events-none select-none transition duration-200 group-hover:brightness-110`}
      />
    </Link>
  );
}
