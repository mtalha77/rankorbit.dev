import Image from "next/image";
import { ORGANIZATION } from "@/lib/organization";
import { ScrollReveal } from "@/components/custom-software/scroll-reveal";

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
        <p className="mt-10 text-[13px] text-white/50">© {year} RankOrbit. All rights reserved.</p>
      </ScrollReveal>
    </footer>
  );
}
