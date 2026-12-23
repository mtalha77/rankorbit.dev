import { UPWORK_AGENCY_URL, UPWORK_RANK_LINE, UPWORK_RANK_SOURCE } from "@/components/custom-software/upwork-proof";
import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, faqSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import { rescueFaqItems } from "@/lib/landing-faqs";
import Image from "next/image";
import { CaseStudies } from "@/components/custom-software/case-studies";
import { Faqs } from "@/components/custom-software/faqs";
import { LandingScroll } from "@/components/custom-software/landing-scroll";
import { ScrollReveal } from "@/components/custom-software/scroll-reveal";
import { SiteFooter } from "@/components/custom-software/site-footer";
import { VibeRescueCta } from "@/components/custom-software/vibe-rescue-cta";
import { VibeRescueHero } from "@/components/custom-software/vibe-rescue-hero";
import { VibeRescueHowItWorks } from "@/components/custom-software/vibe-rescue-how-it-works";
import { VibeRescueProblem } from "@/components/custom-software/vibe-rescue-problem";
import { VibeRescueServices } from "@/components/custom-software/vibe-rescue-services";
import { WhyRankOrbit } from "@/components/custom-software/why-rankorbit";

export const metadata: Metadata = {
  alternates: canonical("/vibe-code-rescue"),
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Vibe Code Rescue",
    description:
      "Audit, stabilize and finish apps built with AI coding tools so founders can ship and own them.",
    path: "/vibe-code-rescue",
    serviceType: "Software rescue and code audit",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Vibe Code Rescue", path: "/vibe-code-rescue" },
  ]),
  faqSchema(rescueFaqItems()),
];

export default function VibeCodeRescuePage() {
  return (
    <LandingScroll>
      <JsonLd data={schemas} />
      <VibeRescueHero />

      <section id="brands" className="relative z-10 px-4 py-5 sm:px-8 sm:py-6">
        <ScrollReveal
          y={24}
          className="mx-auto max-w-7xl overflow-hidden rounded-[16px] bg-white shadow-[0_12px_32px_-20px_rgba(12,16,19,0.35)] sm:rounded-none"
        >
          <div className="h-[2px] bg-gradient-to-r from-[#0C1013] via-[#555555] to-[#05FF85]" />
          <div className="grid grid-cols-2 sm:flex sm:divide-x sm:divide-[#555555]/15">
            <div className="col-span-2 flex items-center gap-3 border-b border-[#555555]/15 px-4 py-3.5 sm:col-auto sm:shrink-0 sm:border-b-0 sm:px-6 sm:py-5">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-[#05FF85]" />
              <div>
                <p className="font-heading text-[15px] leading-tight font-bold tracking-[-0.02em] text-[#0C1013] sm:text-[16px]">
                  Verified by
                </p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.14em] text-[#555555] uppercase sm:text-[11px]">
                  Trusted credentials
                </p>
              </div>
            </div>
            {[
              {
                src: "/custom-software/chamber-of-commerce.png",
                alt: "Chamber of Commerce",
                width: 1024,
                height: 1024,
              },
              {
                src: "/custom-software/782baafc4219f88f3cd2d796de2fcaf363377cd6.png",
                alt: "BBB Accredited Business",
                width: 300,
                height: 300,
              },
              {
                src: "/custom-software/Group-2085661036.png",
                alt: "ISO 27001 certificate held by parent company Rank Orbit LLC",
                width: 269,
                height: 258,
              },
              {
                src: "/upwork_logo.png",
                alt: "Upwork Top Rated Plus",
                width: 200,
                height: 200,
                title: "Top Rated Plus",
                subtitle: "Upwork · Top 1% in US",
              },
            ].map((badge, index) => (
              <div
                key={badge.alt}
                className={`flex min-w-0 items-center justify-center px-3 py-3.5 sm:flex-1 sm:px-4 sm:py-4 ${
                  index % 2 === 1 ? "border-l border-[#555555]/15" : ""
                } ${index > 1 ? "border-t border-[#555555]/15 sm:border-t-0" : ""} sm:border-l-0`}
              >
                {"title" in badge && badge.title ? (
                  <a
                    href={UPWORK_AGENCY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${badge.alt}. ${UPWORK_RANK_LINE} (${UPWORK_RANK_SOURCE}). Opens our Upwork profile`}
                    className="flex items-center gap-2.5 underline-offset-4 hover:underline"
                  >
                    <Image
                      src={badge.src}
                      alt=""
                      width={badge.width}
                      height={badge.height}
                      className="size-9 shrink-0 object-contain sm:size-12"
                    />
                    <div className="min-w-0 text-left">
                      <p className="font-heading text-[13px] leading-tight font-bold tracking-[-0.02em] text-[#0C1013] sm:text-[15px]">
                        {badge.title}
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-[#555555] uppercase sm:text-[11px]">
                        {badge.subtitle}
                      </p>
                    </div>
                  </a>
                ) : (
                  <Image
                    src={badge.src}
                    alt={badge.alt}
                    width={badge.width}
                    height={badge.height}
                    className="h-10 w-auto max-w-full object-contain sm:h-16"
                  />
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <VibeRescueProblem />

      <VibeRescueServices />

      <VibeRescueHowItWorks className="bg-white" />

      <CaseStudies className="bg-white" />

      <WhyRankOrbit className="bg-[#E9EEF3]" />

      <Faqs variant="rescue" />

      <VibeRescueCta />

      <SiteFooter />
    </LandingScroll>
  );
}
