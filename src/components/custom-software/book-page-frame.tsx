"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { readScopeLeadFromStorage, scopeLeadSource } from "@/lib/scope-lead";

const background = [
  "radial-gradient(980px 620px at 92% -8%, rgba(5, 255, 133, 0.28), transparent 58%)",
  "radial-gradient(820px 560px at 4% -6%, rgba(5, 255, 133, 0.12), transparent 56%)",
  "radial-gradient(700px 420px at 50% 120%, rgba(255, 255, 255, 0.9), transparent 60%)",
  "linear-gradient(180deg, #F5F7F6 0%, #FFFFFF 100%)",
].join(", ");

function landingFromSource(source: string, fallback: string) {
  if (source.startsWith("/industries")) return "/industries";
  if (source.startsWith("/hire-developers")) return "/hire-developers";
  if (source.startsWith("/custom-software-development")) {
    return "/custom-software-development";
  }
  return fallback;
}

export function BookPageFrame({
  homeHref,
  homeLabel,
  useScopeSource = false,
  children,
}: {
  homeHref: string;
  homeLabel: string;
  useScopeSource?: boolean;
  children: ReactNode;
}) {
  const [href, setHref] = useState(homeHref);

  useEffect(() => {
    if (!useScopeSource) return;
    const source = scopeLeadSource(readScopeLeadFromStorage());
    setHref(landingFromSource(source, homeHref));
  }, [homeHref, useScopeSource]);

  return (
    <div className="h-dvh overflow-y-auto bg-[#F5F7F6] text-[#0C1013]" style={{ background }}>
      <header className="mx-auto flex max-w-7xl items-center px-6 py-5 sm:px-8 sm:py-6">
        <Link href={href} aria-label={homeLabel}>
          <Image
            src="/custom-software/logo-mark.png"
            alt="rankorbit.dev"
            width={3580}
            height={420}
            priority
            className="h-5 w-auto"
          />
        </Link>
      </header>
      <main className="mx-auto flex w-full max-w-[920px] flex-col items-center px-5 pb-16 text-center">
        <h1 className="font-heading text-[32px] leading-none font-black tracking-[-0.03em] text-[#0C1013] sm:text-[40px]">
          Book your call
        </h1>
        {children}
      </main>
    </div>
  );
}
