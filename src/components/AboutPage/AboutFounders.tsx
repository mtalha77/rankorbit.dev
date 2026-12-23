import { sectionPaddingX } from "@/lib/design";
import { BRAND } from "@/lib/seo/site";

/**
 * /about only: the two co-founders with their LinkedIn profiles.
 * Kept small and text-only on purpose. Names and links come from BRAND.founders,
 * the same source the Organization schema uses.
 */
export function AboutFounders() {
  return (
    <section
      id="founders"
      aria-labelledby="founders-heading"
      className="w-full bg-[#F7F6F2] py-10 dark:bg-[#0a0a0a] sm:py-12"
    >
      <div className={`mx-auto w-full max-w-[86rem] ${sectionPaddingX.portfolio}`}>
        <div className="flex flex-col gap-5 rounded-[1.5rem] border border-zinc-200 bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between dark:border-white/10 dark:bg-[#111212]">
          <div>
            <p className="font-sans text-[13px] font-semibold tracking-[0.18em] text-[#049B56] uppercase dark:text-[#05FF85]">
              Founders
            </p>
            <h2 id="founders-heading" className="mt-2 font-sans text-2xl leading-tight font-bold text-[#0C1013] dark:text-white">
              Rank Orbit Dev is a US company, founded in {BRAND.foundingYear} by Talha Arif and M Talha
            </h2>
          </div>
          <ul className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            {BRAND.founders.map((founder) => (
              <li key={founder.name}>
                <a
                  href={founder.sameAs[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-zinc-200 px-4 py-3 transition hover:border-[#05C46C]/70 dark:border-white/10"
                >
                  <span
                    aria-hidden
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0C1013] font-sans text-sm font-bold text-white dark:bg-white dark:text-[#0C1013]"
                  >
                    {founder.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block font-sans text-base font-bold text-[#0C1013] dark:text-white">{founder.name}</span>
                    <span className="block font-sans text-[14px] text-[#52525C] dark:text-zinc-300">
                      {founder.jobTitle}
                      {founder.location ? ` · ${founder.location}` : ""}
                    </span>
                    <span className="block font-sans text-[14px] font-semibold whitespace-nowrap text-[#049B56] group-hover:underline dark:text-[#05FF85]">
                      LinkedIn profile
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
