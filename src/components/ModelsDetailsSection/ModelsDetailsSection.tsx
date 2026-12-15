import Link from "next/link";
import { MODELS } from "@/lib/models";

function CtaArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M2 14L14 2M14 2H6M14 2V8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 text-primary">
      <path
        d="M3.5 8.5l2.3 2.3L12.5 4.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ModelsDetailsSection() {
  return (
    <section className="w-full bg-zinc-100 px-4 py-16 dark:bg-[#0a0a0a] sm:px-6 md:px-8">
      <div className="mx-auto max-w-[120rem]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.35fr_0.65fr] md:gap-14">
          <div>
            <p className="font-sans text-base text-zinc-600 sm:text-lg dark:text-zinc-400">
              Clear expectations, predictable delivery, and a model that flexes to your stage.
            </p>
          </div>
          <div>
            <h2 className="font-sans text-2xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-3xl md:text-4xl lg:text-5xl">
              Model details, at a glance.
            </h2>
            <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              Pick the structure that matches your timeline and risk tolerance. Each model is designed
              to keep scope, ownership, and outcomes transparent.
            </p>
          </div>
        </div>

        <div className="mt-12 space-y-6 lg:mt-16 lg:space-y-8">
          {MODELS.map((model, index) => (
            <article
              key={model.slug}
              id={model.slug}
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-zinc-200 bg-white/90 ring-1 ring-zinc-200/80 backdrop-blur-md dark:border-white/5 dark:bg-zinc-900/40 dark:ring-white/5"
            >
              <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#04E885]">
                    Model {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-sans text-xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
                    {model.title}
                  </h3>
                  <p className="mt-3 font-sans text-base font-medium leading-relaxed text-zinc-800 dark:text-zinc-200 sm:text-lg">
                    {model.description}
                  </p>
                  {model.whatItIs ? (
                    <div className="mt-5">
                      <p className="font-sans text-xs font-semibold uppercase tracking-widest text-zinc-500">
                        What it is
                      </p>
                      <p className="mt-2 font-sans text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                        {model.whatItIs}
                      </p>
                    </div>
                  ) : null}

                  {(model.commitment || model.billing || model.startsFrom) && (
                    <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                      {model.commitment ? (
                        <div className="rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                          <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                            Commitment
                          </dt>
                          <dd className="mt-1.5 font-sans text-sm text-zinc-800 dark:text-zinc-200">
                            {model.commitment}
                          </dd>
                        </div>
                      ) : null}
                      {model.billing ? (
                        <div className="rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                          <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                            Billing
                          </dt>
                          <dd className="mt-1.5 font-sans text-sm text-zinc-800 dark:text-zinc-200">
                            {model.billing}
                          </dd>
                        </div>
                      ) : null}
                      {model.startsFrom ? (
                        <div className="rounded-xl border border-primary/25 bg-primary/10 px-3 py-3">
                          <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-primary/80">
                            Starts from
                          </dt>
                          <dd className="mt-1.5 font-sans text-sm font-semibold text-primary">
                            {model.startsFrom}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
                  <div>
                    <p className="font-sans text-xs font-semibold uppercase tracking-widest text-zinc-500">
                      Best for
                    </p>
                    <ul className="mt-3 space-y-2">
                      {model.bestFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-sans text-sm text-zinc-800 dark:text-zinc-200"
                        >
                          <span className="mt-0.5">
                            <CheckIcon />
                          </span>
                          <span className="text-zinc-700 dark:text-zinc-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-sans text-xs font-semibold uppercase tracking-widest text-zinc-500">
                      Includes
                    </p>
                    <ul className="mt-3 space-y-2">
                      {model.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 font-sans text-sm text-zinc-800 dark:text-zinc-200"
                        >
                          <span className="mt-0.5">
                            <CheckIcon />
                          </span>
                          <span className="text-zinc-700 dark:text-zinc-300">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="group mt-5 inline-flex w-fit max-w-full items-center gap-1.5 self-start rounded-full border border-zinc-400 bg-transparent py-1.5 pl-3.5 pr-1.5 font-sans text-[10px] font-bold uppercase leading-none tracking-widest text-zinc-900 transition-colors duration-200 hover:border-[#04E885] hover:text-[#04E885] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#04E885]/60 dark:border-white/30 dark:text-white dark:hover:border-[#04E885] dark:hover:text-[#04E885] sm:mt-6"
                      aria-label={`Get in touch about ${model.title}`}
                    >
                      <span className="whitespace-nowrap">Get in touch</span>
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-zinc-400 bg-transparent text-zinc-900 transition-colors duration-200 group-hover:border-[#04E885] group-hover:text-[#04E885] dark:border-white/30 dark:text-white dark:group-hover:border-[#04E885] dark:group-hover:text-[#04E885]">
                        <CtaArrowIcon className="h-2.5 w-2.5" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
