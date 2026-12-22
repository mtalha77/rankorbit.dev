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

export function LandingPage({ variant = "services" }: { variant?: "services" | "industries" }) {
  return (
    <LandingScroll>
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
          <FitFrame className={variant === "industries" ? "pt-20 pb-6 sm:pt-24 sm:pb-10" : undefined}>
            <p className={`flex items-center justify-center gap-2 text-[13px] font-semibold tracking-[0.18em] text-white uppercase ${variant === "industries" ? "mb-2.5" : "mb-5 sm:mb-6"}`}>
              <span className="size-1.5 rounded-full bg-[#05FF85]" />
              {variant === "industries" ? "Software For Industries" : "Custom software development"}
            </p>

            <h1 className="font-heading text-[30px] leading-[1.28] font-black tracking-[-0.02em] [word-spacing:0.07em] text-white sm:text-[56px] sm:leading-[1.22]">
              {variant === "industries" ? (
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

            <p className={`mx-auto max-w-[920px] text-[16px] leading-[1.5] font-medium text-white/85 sm:text-[20px] ${variant === "industries" ? "mt-3" : "mt-5 sm:mt-6"}`}>
              {variant === "industries" ? (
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

            {variant === "industries" ? (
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

            <div className={`relative z-0 w-full overflow-x-clip sm:mx-auto sm:max-w-[760px] ${variant === "industries" ? "mt-4" : "mt-6 sm:mt-8"}`}>
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-x-24 -bottom-20 -top-12 z-0 bg-[radial-gradient(ellipse_at_center,rgba(5,255,133,0.08),transparent_68%)] blur-3xl"
              />
              <section id="book" className="relative z-10 w-full overflow-hidden rounded-[26px] border border-white bg-white text-center shadow-[0_24px_50px_-28px_rgba(12,16,19,0.4)] sm:rounded-[28px]">
                <div className={`sm:px-8 sm:py-7 ${variant === "industries" ? "px-4 py-4" : "px-5 py-6"}`}>
                  <h2 className="font-heading text-[18px] font-bold tracking-[-0.03em] text-[#0C1013] sm:text-[30px]">
                    {variant === "industries" ? "Book a call with our Tech Lead" : "Talk to our Tech Lead"}
                  </h2>
                  <p className="mt-1.5 text-[13px] text-[#555555] sm:text-[16px]">
                    {variant === "industries"
                      ? "Free 30-minute call dedicated to your idea."
                      : "Free 30 minute meeting dedicated to your project scope."}
                  </p>

                  {variant === "industries" ? (
                    <ul
                      aria-label="Good to know before you book"
                      className="mt-3 flex flex-wrap items-center justify-center gap-2"
                    >
                      {[
                        "ISO 27001 certified",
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
                    {variant === "industries"
                      ? "Which industry is this for?"
                      : "What do you want to build?"}
                  </h3>

                  {variant === "industries" ? <IndustryOptions /> : <BuildOptions />}

                  <p className="mt-3.5 inline-flex items-center justify-center gap-2 text-[13px] font-medium text-[#555555]">
                    <span className="size-1.5 rounded-full bg-[#05FF85]" />
                    Takes under a minute
                  </p>

                </div>
              </section>
            </div>

            <figure className={`mx-auto flex w-full max-w-[520px] flex-col items-center ${variant === "industries" ? "mt-3" : "mt-5"}`}>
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
                alt: "ISO 27001 certified",
                width: 269,
                height: 258,
              },
              {
                src: "/upwork_logo.png",
                alt: "Upwork Top Rated Plus",
                width: 200,
                height: 200,
                title: "Top Rated Plus",
                subtitle: "Upwork",
              },
            ].map((badge, index) => (
              <div
                key={badge.alt}
                className={`flex min-w-0 items-center justify-center px-3 py-3.5 sm:flex-1 sm:px-4 sm:py-4 ${
                  index % 2 === 1 ? "border-l border-[#555555]/15" : ""
                } ${index > 1 ? "border-t border-[#555555]/15 sm:border-t-0" : ""} sm:border-l-0`}
              >
                {"title" in badge && badge.title ? (
                  <div className="flex min-w-0 items-center gap-2 sm:gap-2.5" role="img" aria-label={badge.alt}>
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
                  </div>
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

      {variant === "industries" ? <CaseStudies className="bg-white" /> : null}

      {variant === "industries" ? <IndustriesSection /> : <SoftwareSection />}

      <HowItWorks className="bg-white" detailed={variant === "industries"} />

      <BuildCta />

      {variant === "industries" ? null : <CaseStudies className="bg-white" />}

      <OurWork path={variant === "industries" ? "/industries" : "/custom-software-development"} />

      <WhyRankOrbit className="bg-[#E9EEF3]" />

      <Faqs startingPrice={variant === "industries"} />

      <SiteFooter />
    </LandingScroll>
  );
}
