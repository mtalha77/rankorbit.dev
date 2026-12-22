import Link from "next/link";
import { IndustriesHeader } from "@/components/Industries/IndustriesHeader";
import { HOME_INDUSTRIES } from "@/components/Industries/industries-content";
import { DeviceShowcase } from "@/components/CaseStudyStory/DeviceShowcase";
import { getCaseStudy } from "@/lib/case-studies";
import { sectionPaddingX } from "@/lib/design";

/**
 * Homepage "Industries We Serve": four industries in a static grid.
 * Each card shows a 3D device mockup of a real project we shipped in that industry.
 * No scroll-driven effects: the section scrolls like any other.
 */
export function Industries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="w-full max-w-[100vw] bg-[#F7F6F2] py-12 dark:bg-[#0a0a0a] sm:py-16 lg:py-20"
    >
      <div className={`mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}>
        <IndustriesHeader />

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 lg:gap-6">
          {HOME_INDUSTRIES.map((industry) => {
            const study = getCaseStudy(industry.projectSlug);
            return (
              <li key={industry.id}>
                <Link
                  href={industry.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white transition duration-300 hover:border-[#05FF85]/70 hover:shadow-[0_30px_70px_-40px_rgba(5,255,133,0.55)] dark:border-white/10 dark:bg-[#111212]"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-24 right-[-10%] size-[26rem] rounded-full bg-[#05FF85]/[0.07] blur-3xl transition duration-500 group-hover:bg-[#05FF85]/[0.12]"
                  />

                  <div className="relative flex flex-col gap-4 px-6 pt-7 sm:px-8 sm:pt-8">
                    <p className="font-sans text-[12px] font-semibold tracking-[0.16em] text-[#049B56] uppercase dark:text-[#05FF85]">
                      {industry.eyebrow}
                    </p>
                    <h3 className="font-sans text-[1.6rem] leading-[1.15] font-bold tracking-[0.01em] text-[#0C1013] sm:text-[2rem] dark:text-white">
                      {industry.title}
                    </h3>
                    <p className="max-w-[34rem] font-sans text-base leading-[1.6] text-[#757472] dark:text-zinc-400">
                      {industry.description}
                    </p>
                    <ul className="flex flex-wrap gap-2" aria-label={`What we build for ${industry.title}`}>
                      {industry.builds.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-zinc-200 px-3 py-1 font-sans text-[13px] font-medium text-[#22211F] dark:border-white/15 dark:text-zinc-200"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative mt-6 flex flex-1 items-end justify-center px-6 pb-2 sm:px-10">
                    {study ? (
                      <div className="w-full max-w-[36rem]">
                        <DeviceShowcase desktop={study.showcase[0]} phones={study.phones} variant="card" />
                      </div>
                    ) : null}
                  </div>

                  <div className="relative flex items-center justify-between gap-4 border-t border-zinc-200 px-6 py-4 sm:px-8 dark:border-white/10">
                    <span className="font-sans text-[13px] text-[#757472] dark:text-zinc-400">
                      Shown: {industry.projectName}
                    </span>
                    <span className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#0C1013] transition group-hover:gap-3 dark:text-white">
                      {industry.cta}
                      <span aria-hidden className="text-[#049B56] dark:text-[#05FF85]">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
