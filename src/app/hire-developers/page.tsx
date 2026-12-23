import { UPWORK_AGENCY_URL, UPWORK_RANK_LINE, UPWORK_RANK_SOURCE, UpworkProof } from "@/components/custom-software/upwork-proof";
import { ClutchProof } from "@/components/custom-software/clutch-proof";
import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import Image from "next/image";
import { HireConnectForm } from "@/components/custom-software/hire-connect-form";
import { SiteHeader } from "@/components/custom-software/site-header";
import { CaseStudies } from "@/components/custom-software/case-studies";
import { HowItWorks } from "@/components/custom-software/how-it-works";
import { HireTakesMonths } from "@/components/custom-software/hire-takes-months";
import { HireGetDevs } from "@/components/custom-software/hire-get-devs";
import { Faqs } from "@/components/custom-software/faqs";
import { SiteFooter } from "@/components/custom-software/site-footer";
import { LandingScroll } from "@/components/custom-software/landing-scroll";
import { ScrollReveal } from "@/components/custom-software/scroll-reveal";
import { WhyRankOrbit } from "@/components/custom-software/why-rankorbit";

export const metadata: Metadata = {
  alternates: canonical("/hire-developers"),
  title: "Hire Software Developers for Your Team | Rank Orbit Dev",
  description:
    "Hire senior software developers who join your team, overlap with your working hours and start within 2 weeks on web, mobile, AI and SaaS products.",
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Hire software developers",
    serviceType: "Software developer staffing",
    description: "Hire senior software developers who join your team, overlap with your working hours and start within 2 weeks on web, mobile, AI and SaaS products.",
    path: "/hire-developers",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Hire developers", path: "/hire-developers" },
  ]),
];

export default function HireDevelopersPage() {
  return (
    <LandingScroll>
      <JsonLd data={schemas} />

      <div className="relative min-h-dvh overflow-hidden bg-[#0C1013] lg:h-dvh">
        <Image
          src="/banner.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-[35%_center] sm:object-[22%_center]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0C1013_0%,rgba(12,16,19,0.88)_28%,rgba(12,16,19,0.55)_55%,rgba(12,16,19,0.72)_100%)] lg:bg-[linear-gradient(90deg,#0C1013_0%,rgba(12,16,19,0.97)_18%,rgba(12,16,19,0.88)_34%,rgba(12,16,19,0.68)_48%,rgba(12,16,19,0.42)_62%,rgba(12,16,19,0.22)_74%,rgba(12,16,19,0.08)_86%,rgba(12,16,19,0)_100%)]"
        />
        <SiteHeader />

        <main className="relative z-10 flex min-h-dvh items-start px-4 pt-24 pb-10 sm:px-8 sm:pb-12 lg:h-full lg:min-h-0 lg:items-center lg:overflow-hidden lg:pb-10">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,380px)] lg:gap-10">
            <div className="text-left">
              <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-white uppercase sm:text-[13px]">
                <span className="size-1.5 rounded-full bg-[#05FF85]" />
                Senior software developers
              </p>

              <h1 className="font-heading mt-3 max-w-xl text-[28px] leading-[1.1] font-black tracking-[-0.035em] text-white sm:mt-4 sm:text-[48px] lg:text-[56px]">
                Senior Software Developers. On your team. On your hours
                <span className="text-[#05FF85]">.</span>{" "}
              </h1>

              <p className="mt-4 max-w-lg text-[15px] leading-[1.55] font-medium text-white/85 sm:mt-5 sm:text-[18px]">
                We provide you with experienced Software developers, exactly when
                you need them. Highly responsive, with working hours that overlap yours.
              </p>
              <ClutchProof onDark className="mt-6 border-l-2 border-[#05FF85] pl-4" />
              <UpworkProof onDark className="mt-5" />
            </div>

            <div className="relative w-full max-w-[440px] justify-self-center lg:max-w-none lg:justify-self-stretch">
              <HireConnectForm />
            </div>
          </div>
        </main>
      </div>

      <section id="brands" className="relative z-10 px-4 py-5 sm:px-8 sm:py-6">
        <ScrollReveal y={24} className="mx-auto max-w-7xl overflow-hidden rounded-[16px] bg-white shadow-[0_12px_32px_-20px_rgba(12,16,19,0.35)] sm:rounded-none">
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

      <HireTakesMonths />

      <HowItWorks className="bg-white" />

      <HireGetDevs />

      <WhyRankOrbit className="bg-white" />

      <CaseStudies className="bg-[#E9EEF3]" />

      <Faqs />

      <SiteFooter />
    </LandingScroll>
  );
}
