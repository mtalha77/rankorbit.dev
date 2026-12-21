import Link from "next/link";
import type { CaseStudy, CaseStudySection } from "@/lib/case-studies";
import { CaseStudyShowcase } from "./CaseStudyShowcase";

const eyebrow =
  "font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#049B56] dark:text-[#05FF85]";
const h2 =
  "font-sans text-2xl font-bold tracking-[0.01em] text-[#0C1013] dark:text-white sm:text-3xl";
const body = "font-sans text-base leading-[1.75] text-[#555555] dark:text-zinc-300 sm:text-[17px]";

function Section({ section, index }: { section: CaseStudySection; index: number }) {
  const items = section.bullets ?? section.steps;
  return (
    <section className="grid gap-6 border-t border-zinc-200 py-10 dark:border-white/10 sm:py-12 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] lg:gap-12">
      <div>
        <p className={eyebrow}>{String(index + 1).padStart(2, "0")}</p>
        <h2 className={`mt-2 ${h2}`}>{section.heading}</h2>
      </div>
      <div className="min-w-0">
        {section.paragraphs?.map((p) => (
          <p key={p} className={`${body} mb-4 last:mb-0`}>
            {p}
          </p>
        ))}
        {items ? (
          <ul className="grid gap-3 sm:grid-cols-2">
            {items.map((item, i) => (
              <li
                key={item.text}
                className="group rounded-2xl border border-zinc-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#049B56]/50 hover:shadow-[0_18px_40px_-28px_rgba(4,155,86,0.55)] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#05FF85]/40"
              >
                {section.steps ? (
                  <span className="mb-3 inline-flex size-7 items-center justify-center rounded-full bg-[#05FF85] font-sans text-xs font-bold text-[#0a0a0a]">
                    {i + 1}
                  </span>
                ) : (
                  <span className="mb-3 block h-0.5 w-8 rounded-full bg-[#05FF85] transition-all duration-300 group-hover:w-12" aria-hidden />
                )}
                <p className="font-sans text-[15px] leading-[1.6] text-[#555555] dark:text-zinc-300">
                  {item.title ? (
                    <strong className="font-semibold text-[#0C1013] dark:text-white">{item.title} </strong>
                  ) : null}
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

export function CaseStudyStory({
  study,
  title,
  fallbackImage,
}: {
  study: CaseStudy;
  title: string;
  fallbackImage: string;
}) {
  const clientLink = study.glance.find((g) => g.href && !g.href.includes("clutch"))?.href;
  const showcase =
    study.showcase.length > 0
      ? study.showcase
      : [{ src: fallbackImage, label: title, alt: `${title} product screens` }];

  return (
    <article
      aria-labelledby="case-study-heading"
      className="w-full border-t border-zinc-200 bg-[#F7F6F2] dark:border-white/10 dark:bg-[#0d0d0d]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        {/* Lead */}
        <p className={eyebrow}>Case study</p>
        <h2
          id="case-study-heading"
          className="mt-3 max-w-4xl font-sans text-[clamp(1.6rem,3.4vw,2.6rem)] font-bold leading-[1.15] tracking-[0.01em] text-[#0C1013] dark:text-white"
        >
          {study.lead.split(". ")[0]}.
        </h2>
        <p className={`mt-5 max-w-3xl ${body}`}>{study.lead.split(". ").slice(1).join(". ")}</p>

        {/* Results */}
        <dl className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {study.stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col rounded-2xl bg-[#0C1013] p-6 text-white ring-1 ring-white/5 dark:bg-white/[0.04]"
            >
              <dt className="order-2 mt-2 font-sans text-sm text-white/65">{s.label}</dt>
              <dd className="order-1 font-sans text-4xl font-bold tracking-tight text-[#05FF85] sm:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>

        {/* Product */}
        <div className="mt-12">
          <CaseStudyShowcase images={showcase} url={clientLink} />
        </div>

        {study.details && study.details.length > 0 ? (
          study.detailStyle === "phone" ? (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {study.details.map((d) => (
                <figure key={d.src} className="group text-center">
                  <div className="mx-auto overflow-hidden rounded-[1.6rem] border-[6px] border-[#0C1013] bg-[#0C1013] shadow-[0_24px_50px_-30px_rgba(12,16,19,0.7)] transition duration-300 group-hover:-translate-y-1 dark:border-zinc-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={d.src} alt={d.alt} className="block h-auto w-full" loading="lazy" decoding="async" />
                  </div>
                  <figcaption className="mt-3 font-sans text-sm font-medium text-[#0C1013] dark:text-white">{d.label}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className={`mt-6 grid gap-4 ${study.details.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {study.details.map((d) => (
                <figure
                  key={d.src}
                  className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="flex max-h-[420px] items-center justify-center overflow-hidden bg-zinc-100 p-4 dark:bg-black/30 sm:p-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={d.src}
                      alt={d.alt}
                      className="block max-h-[380px] w-auto max-w-full rounded-xl shadow-[0_20px_40px_-28px_rgba(12,16,19,0.6)] transition duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="px-5 py-4">
                    <p className="font-sans text-sm font-semibold text-[#0C1013] dark:text-white">{d.label}</p>
                    {d.caption ? (
                      <p className="mt-1 font-sans text-sm leading-[1.55] text-[#555555] dark:text-zinc-400">{d.caption}</p>
                    ) : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          )
        ) : null}

        {/* At a glance */}
        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 dark:border-white/10 dark:bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {study.glance.map((g) => (
            <div key={g.label} className="bg-white p-5 dark:bg-[#111]">
              <dt className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">{g.label}</dt>
              <dd className="mt-2 font-sans text-[15px] leading-snug text-[#0C1013] dark:text-white">
                {g.href ? (
                  <a href={g.href} target="_blank" rel="noopener noreferrer" className="underline decoration-[#049B56]/40 underline-offset-4 hover:text-[#049B56] dark:hover:text-[#05FF85]">
                    {g.value}
                  </a>
                ) : (
                  g.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        {/* Story */}
        <div className="mt-14">
          {study.sections.map((section, i) => (
            <Section key={section.heading} section={section} index={i} />
          ))}
        </div>

        {/* Client quote */}
        {study.quote ? (
          <figure className="mt-6 rounded-3xl bg-[#0C1013] p-8 text-white sm:p-12">
            <span className="font-serif text-6xl leading-none text-[#05FF85]" aria-hidden>
              &ldquo;
            </span>
            <blockquote className="mt-2 max-w-3xl font-sans text-xl font-medium leading-[1.5] sm:text-2xl">
              {study.quote.text}
            </blockquote>
            <figcaption className="mt-6 font-sans text-sm text-white/70">
              <span className="font-semibold text-white">{study.quote.name}</span>, {study.quote.role}
              {study.quote.href ? (
                <>
                  {" · "}
                  <a href={study.quote.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#05FF85]">
                    Read the review
                  </a>
                </>
              ) : null}
            </figcaption>
          </figure>
        ) : null}

        {/* Next step */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-zinc-200 bg-white p-8 dark:border-white/10 dark:bg-white/[0.03] sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="font-sans text-xl font-bold text-[#0C1013] dark:text-white sm:text-2xl">Building something similar?</p>
            <p className="mt-1 font-sans text-[15px] text-[#555555] dark:text-zinc-400">
              Tell us what you are building and we will scope it with you.
            </p>
          </div>
          <Link
            href="/scope"
            className="cssbuttons-io inline-flex h-12 shrink-0 items-center justify-center px-7 text-[15px] font-semibold sm:h-14 sm:text-[16px]"
          >
            <span>Scope your project</span>
          </Link>
        </div>

        {study.sources && study.sources.length > 0 ? (
          <p className="mt-8 font-sans text-xs text-zinc-500">
            Sources:{" "}
            {study.sources.map((s, i) => (
              <span key={s.href}>
                {i > 0 ? ", " : null}
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#049B56]">
                  {s.label}
                </a>
              </span>
            ))}
          </p>
        ) : null}
      </div>
    </article>
  );
}
