import Image from "next/image";
import Link from "next/link";
import { ORGANIZATION } from "@/lib/organization";
import { ScrollReveal } from "@/components/custom-software/scroll-reveal";

/** Links back into the main rankorbit.dev site, so these landing pages are not a dead end. */
const SITE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/custom-software-development", label: "Custom software" },
  { href: "/hire-developers", label: "Hire developers" },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#0C1013] px-4 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20">
      <ScrollReveal className="mx-auto flex max-w-lg flex-col items-center text-center" y={24}>
        <Image
          src="/custom-software/logo-mark-light.png"
          alt="rankorbit.dev"
          width={3580}
          height={420}
          className="h-8 w-auto"
        />
        <p className="mt-5 text-[15px] leading-[1.65] text-white/70">
          Custom software, built by a senior product and engineering team. From the squad behind 200+ shipped products.
        </p>
        <p className="mt-6 text-[14px] text-white">
          <a href={`mailto:${ORGANIZATION.email}`} className="transition hover:text-[#05FF85]">
            {ORGANIZATION.email}
          </a>
        </p>
        <nav aria-label="rankorbit.dev" className="mt-8 flex max-w-[90vw] flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] sm:w-[40rem]">
          {SITE_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-white/70 transition hover:text-[#05FF85]">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="mt-3 flex justify-center gap-x-5 text-[12px]">
          <Link href="/privacy" className="text-white/50 transition hover:text-[#05FF85]">Privacy</Link>
          <Link href="/terms" className="text-white/50 transition hover:text-[#05FF85]">Terms</Link>
        </p>
        <p className="mt-8 text-[13px] text-white/50">© {year} Rank Orbit Dev. All rights reserved.</p>
      </ScrollReveal>
    </footer>
  );
}
