import { UPWORK_AGENCY_URL, UPWORK_RANK_LINE, UPWORK_RANK_SOURCE } from "@/components/custom-software/upwork-proof";
import Image from "next/image";
import { BuildOptions } from "@/components/custom-software/build-options";
import { IndustryOptions } from "@/components/custom-software/industry-options";
import { FitFrame } from "@/components/custom-software/fit-frame";
import { SiteHeader } from "@/components/custom-software/site-header";
import { BuildCta } from "@/components/custom-software/build-cta";
import { CaseStudies } from "@/components/custom-software/case-studies";
import { OurWork } from "@/components/OurWork/OurWork";
import { HowItWorks } from "@/components/custom-software/how-it-works";
import { IndustriesSection } from "@/components/custom-software/industries-section";
import { SoftwareSection } from "@/components/custom-software/software-section";
import { Faqs } from "@/components/custom-software/faqs";
import { SiteFooter } from "@/components/custom-software/site-footer";
import { LandingScroll } from "@/components/custom-software/landing-scroll";
import { ScrollReveal } from "@/components/custom-software/scroll-reveal";
import { WhyRankOrbit } from "@/components/custom-software/why-rankorbit";

const SHIPPED_LOGOS = [
  { name: "Brello Health", src: "/client-logos/brello.png", width: 924, height: 271, className: "h-7 sm:h-8", tile: "bg-white" },
  { name: "Snatched", src: "/client-logos/snatched.png", width: 400, height: 70, className: "h-6 sm:h-7", tile: "bg-white" },
  { name: "Teledental", src: "/client-logos/teledental-full.png", width: 1200, height: 287, className: "h-7 sm:h-8", tile: "bg-white" },
  { name: "Caro Health", src: "/client-logos/caro-health.png", width: 338, height: 74, className: "h-6 sm:h-7", tile: "bg-white" },
  { name: "Quatta", src: "/client-logos/quatta-white.webp", width: 330, height: 93, className: "h-6 sm:h-7", tile: "bg-[#0C1013]" },
] as const;
const TRUST_FACTS = [
  "ISO 27001 certified parent company",
  "BAA signed on request",
  "Scoped in 1 to 2 weeks",
  "Projects typically start at $5,000",
] as const;

/** /industries hero: no photo, one short promise, proof names and the booking card. Follows the site theme. */
function IndustriesHero() {
  return (
    <div className="relative overflow-x-clip">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_at_top,rgba(5,255,133,0.16),transparent_62%)]"
      />
      <SiteHeader />

      <main className="relative z-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-stretch px-4 pt-28 pb-10 text-center sm:px-8 sm:pt-36 sm:pb-14">
          <p className="mb-4 flex items-center justify-center gap-2 text-[13px] font-semibold tracking-[0.18em] text-[#0C1013] uppercase">
            <span className="size-1.5 rounded-full bg-[#05FF85]" />
            Software for industries
          </p>

          <h1 className="font-heading text-[32px] leading-[1.2] font-black tracking-[-0.02em] text-[#0C1013] sm:text-[60px] sm:leading-[1.12]">
            Telehealth, marketplace and SaaS platforms
            <br className="hidden sm:block" /> built by{" "}
            <span className="text-[#049B56]">one senior team</span>.
          </h1>

          <p className="mx-auto mt-4 max-w-[760px] text-[18px] leading-[1.5] font-medium text-[#555555] sm:text-[21px]">
            A clickable prototype before the build, senior engineers throughout, and code you own.
          </p>

          <ul
            aria-label="Platforms we have shipped"
            className="mx-auto mt-5 flex max-w-[1080px] flex-wrap items-center justify-center gap-x-3 gap-y-2.5 sm:gap-x-4"
          >
            <li className="w-full text-[12px] font-semibold tracking-[0.16em] text-[#555555] uppercase sm:w-auto sm:pr-1">
              Shipped for
            </li>
            {SHIPPED_LOGOS.map((logo) => (
              <li
                key={logo.name}
                data-light
                className={`flex h-12 items-center rounded-xl px-4 shadow-[0_6px_18px_-12px_rgba(12,16,19,0.5)] ring-1 ring-[#0C1013]/10 sm:h-14 sm:px-5 ${logo.tile}`}
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  unoptimized
                  className={`w-auto ${logo.className}`}
                />
              </li>
            ))}
          </ul>

          <section
            id="book"
            className="relative z-10 mx-auto mt-8 w-full max-w-[780px] overflow-hidden rounded-[28px] border border-[#0C1013]/10 bg-white px-4 py-6 text-center shadow-[0_30px_70px_-40px_rgba(12,16,19,0.45)] sm:px-8 sm:py-8"
          >
            <h2 className="font-heading text-[22px] font-bold text-[#0C1013] sm:text-[30px]">
              Book a free 30-minute call
            </h2>
            <ul
              aria-label="Good to know before you book"
              className="mt-4 flex flex-wrap items-center justify-center gap-2"
            >
              {TRUST_FACTS.map((fact) => (
                <li
                  key={fact}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#05FF85]/15 px-3 py-1 text-[13px] font-semibold text-[#0C1013]"
                >
                  <span aria-hidden>✓</span>
                  {fact}
                </li>
              ))}
            </ul>
            <h3 className="font-heading mt-6 text-[16px] font-bold text-[#0C1013] sm:text-[19px]">
              Which industry is this for?
            </h3>
            <IndustryOptions />
            <p className="mt-4 text-[14px] text-[#555555]">
              Pick an industry, then plan your product or skip straight to booking with your details.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

export function LandingPage({ variant = "services" }: { variant?: "services" | "industries" }) {
  const isIndustries: boolean = false; // the services hero below never renders for industries
  return (
    <LandingScroll>
      {variant === "industries" ? (
        <IndustriesHero />
      ) : (
      <div className="relative min-h-dvh overflow-x-clip">
        <Image
          src="/Collaborative Tech Team Meeting.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-57"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[#0C1013]/67"
        />
        <SiteHeader />

        <main className="relative z-10">
          <FitFrame className={isIndustries ? "pt-20 pb-6 sm:pt-24 sm:pb-10" : undefined}>
            <p className={`flex items-center justify-center gap-2 text-[13px] font-semibold tracking-[0.18em] text-white uppercase ${isIndustries ? "mb-2.5" : "mb-5 sm:mb-6"}`}>
              <span className="size-1.5 rounded-full bg-[#05FF85]" />
              {isIndustries ? "Software For Industries" : "Custom software development"}
            </p>

            <h1 className="font-heading text-[30px] leading-[1.28] font-black tracking-[-0.02em] [word-spacing:0.07em] text-white sm:text-[56px] sm:leading-[1.22]">
              {isIndustries ? (
                <>
                  Telehealth, marketplace and SaaS platforms
                  <br className="hidden sm:block" /> built by{" "}
                  <span className="text-[#05FF85]">one senior team</span>.
                </>
              ) : (
                <>
                  Turn your idea into live, working software
                  <br className="hidden sm:block" /> built & launched by{" "}
                  <span className="text-[#05FF85]">one senior team</span>
                </>
              )}
            </h1>

            <p className={`mx-auto max-w-[920px] text-[16px] leading-[1.5] font-medium text-white/85 sm:text-[20px] ${isIndustries ? "mt-3" : "mt-5 sm:mt-6"}`}>
              {isIndustries ? (
                <>
                  We have shipped live platforms for Brello, Snatched and Teledental.
                  <br className="hidden sm:block" /> You get the same senior engineers, a
                  clickable prototype before the build, and code you own.
                </>
              ) : (
                <>
                  We design, build, and launch your custom web or mobile platform.
                  <br className="hidden sm:block" /> You get clean code, fast delivery,
                  and 100% IP ownership from day one.
                </>
              )}
            </p>

            {isIndustries ? (
              <ul
                aria-label="Platforms we have shipped"
                className="mx-auto mt-3 flex max-w-[920px] flex-wrap items-center justify-center gap-x-5 gap-y-1.5"
              >
                <li className="text-[12px] font-semibold tracking-[0.16em] text-white/60 uppercase">
                  Shipped for
                </li>
                {["Brello Health", "Snatched", "Teledental", "Caro Health", "Quatta"].map((name) => (
                  <li
                    key={name}
                    className="font-heading text-[16px] font-bold tracking-[-0.01em] text-white sm:text-[19px]"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className={`relative z-0 w-full overflow-x-clip sm:mx-auto sm:max-w-[760px] ${isIndustries ? "mt-4" : "mt-6 sm:mt-8"}`}>
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-x-24 -bottom-20 -top-12 z-0 bg-[radial-gradient(ellipse_at_center,rgba(5,255,133,0.08),transparent_68%)] blur-3xl"
              />
              <section id="book" className="relative z-10 w-full overflow-hidden rounded-[26px] border border-white bg-white text-center shadow-[0_24px_50px_-28px_rgba(12,16,19,0.4)] sm:rounded-[28px]">
                <div className={`sm:px-8 sm:py-7 ${isIndustries ? "px-4 py-4" : "px-5 py-6"}`}>
                  <h2 className="font-heading text-[18px] font-bold tracking-[-0.03em] text-[#0C1013] sm:text-[30px]">
                    {isIndustries ? "Book a call with our Tech Lead" : "Talk to our Tech Lead"}
                  </h2>
                  <p className="mt-1.5 text-[13px] text-[#555555] sm:text-[16px]">
                    {isIndustries
                      ? "Free 30-minute call dedicated to your idea."
                      : "Free 30 minute meeting dedicated to your project scope."}
                  </p>

                  {isIndustries ? (
                    <ul
                      aria-label="Good to know before you book"
                      className="mt-3 flex flex-wrap items-center justify-center gap-2"
                    >
                      {[
                        "ISO 27001 certified parent company",
                        "BAA signed on request",
                        "Scoped in 1 to 2 weeks",
                        "Projects typically start at $5,000",
                      ].map((fact) => (
                        <li
                          key={fact}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#05FF85]/15 px-3 py-1 text-[13px] font-semibold text-[#0C1013]"
                        >
                          <span aria-hidden>✓</span>
                          {fact}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <h3 className="font-heading mt-5 text-[14px] font-bold tracking-[-0.01em] text-[#0C1013] sm:text-[18px]">
                    {isIndustries
                      ? "Which industry is this for?"
                      : "What do you want to build?"}
                  </h3>

                  {isIndustries ? <IndustryOptions /> : <BuildOptions />}

                  <p className="mt-3.5 inline-flex items-center justify-center gap-2 text-[13px] font-medium text-[#555555]">
                    <span className="size-1.5 rounded-full bg-[#05FF85]" />
                    Takes under a minute
                  </p>

                </div>
              </section>
            </div>

            <figure className={`mx-auto flex w-full max-w-[520px] flex-col items-center ${isIndustries ? "mt-3" : "mt-5"}`}>
              <Image
                src="/custom-software/avatars/avatar-1.jpg"
                alt="Rickey Jasper"
                width={256}
                height={256}
                className="size-14 rounded-full object-cover"
              />
              <blockquote className="mt-3 max-w-[560px] text-base leading-[1.5] text-white/85">
                “We trusted them completely with the build. That lets us focus on
                growing the business instead of managing developers every day.”
              </blockquote>
              <figcaption className="mt-2.5 text-[15px] font-bold tracking-[-0.01em] text-white">
                Rickey Jasper, Co-Founder, ALTR House
              </figcaption>
            </figure>
          </FitFrame>
        </main>
      </div>
      )}

      <section id="brands" className="relative z-10 px-4 py-6 sm:px-8">
        <ScrollReveal y={24} className="mx-auto max-w-7xl overflow-hidden bg-white shadow-[0_12px_32px_-20px_rgba(12,16,19,0.35)]">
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
                    className="flex min-w-0 items-center gap-2 underline-offset-4 hover:underline sm:gap-2.5"
                  >
                    <Image
                      src={badge.src}
                      alt=""
                      width={badge.width}
                      height={badge.height}
                      className="size-9 shrink-0 object-contain sm:size-12"
                    />
                    <div className="min-w-0 text-left">
                      <p className="font-heading text-[12px] leading-tight font-bold tracking-[-0.02em] text-[#0C1013] sm:text-[15px]">
                        {badge.title}
                      </p>
                      <p className="mt-0.5 text-[9px] font-semibold tracking-[0.14em] text-[#555555] uppercase sm:text-[11px]">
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
                    className="h-10 w-auto max-w-[88px] object-contain sm:h-16 sm:max-w-full"
                  />
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {variant === "industries" ? (
        <>
          <CaseStudies className="bg-white" />
          <IndustriesSection />
          <HowItWorks className="bg-white" detailed />
          <OurWork path="/industries" limit={3} />
          <WhyRankOrbit className="bg-[#E9EEF3]" />
          <Faqs startingPrice />
          <BuildCta />
        </>
      ) : (
        <>
          <SoftwareSection />
          <HowItWorks className="bg-white" />
          <BuildCta />
          <CaseStudies className="bg-white" />
          <OurWork path="/custom-software-development" />
          <WhyRankOrbit className="bg-[#E9EEF3]" />
          <Faqs />
        </>
      )}

      <SiteFooter />
    </LandingScroll>
  );
}
