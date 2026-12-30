"use client";

import Link from "next/link";

const ROWS = [
  {
    engagement: "MVP Development",
    bestFor: "Proving an idea works before committing further budget",
    range: "$10K to $30K",
    timeline: "3 to 12 weeks",
  },
  {
    engagement: "Full Product Development",
    bestFor: "Taking a validated product to production scale",
    range: "$30K to $60K+",
    timeline: "8 to 16 weeks",
  },
  {
    engagement: "Custom Software and Internal Tools",
    bestFor: "Replacing manual processes and systems that no longer fit",
    range: "Scoped per project",
    timeline: "4 to 12 weeks",
  },
  {
    engagement: "Ongoing Support",
    bestFor: "Hosting, maintenance, and updates after launch",
    range: "Fixed monthly",
    timeline: "Ongoing",
  },
] as const;

export function ModelsComparisonTable() {
  return (
    <section className="relative w-full border-t border-zinc-200 bg-zinc-100 px-4 py-12 dark:border-white/10 dark:bg-[#0a0a0a] sm:px-6 sm:py-14 md:px-8 md:py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 0%, rgba(4,232,133,0.08), transparent 55%), radial-gradient(ellipse 50% 40% at 90% 30%, rgba(76,41,207,0.08), transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-[120rem]">
        <div className="mb-8 max-w-2xl">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#04E885]">
            Compare at a glance
          </p>
          <h2 className="mt-2 font-sans text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
            Pick the engagement that fits
          </h2>
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-hidden rounded-2xl border border-zinc-200 bg-white/90 shadow-lg ring-1 ring-zinc-200/80 backdrop-blur-md md:block dark:border-white/10 dark:bg-zinc-900/60 dark:ring-white/5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50/90 dark:border-white/10 dark:bg-white/[0.03]">
                  {["Engagement", "Best for", "Typical range", "Typical timeline"].map((col) => (
                    <th
                      key={col}
                      scope="col"
                      className="px-5 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500 first:pl-6 last:pr-6 dark:text-zinc-400 sm:px-6"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, i) => (
                  <tr
                    key={row.engagement}
                    className={[
                      "border-b border-zinc-200/80 transition-colors last:border-0 hover:bg-primary/[0.04] dark:border-white/5 dark:hover:bg-primary/[0.06]",
                      i % 2 === 1 ? "bg-zinc-50/50 dark:bg-white/[0.015]" : "",
                    ].join(" ")}
                  >
                    <th
                      scope="row"
                      className="px-5 py-5 font-sans text-sm font-semibold tracking-tight text-zinc-950 first:pl-6 dark:text-white sm:px-6 sm:text-base"
                    >
                      {row.engagement}
                    </th>
                    <td className="px-5 py-5 font-sans text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:px-6">
                      {row.bestFor}
                    </td>
                    <td className="px-5 py-5 font-sans text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100 sm:px-6">
                      <span className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[13px] text-primary">
                        {row.range}
                      </span>
                    </td>
                    <td className="px-5 py-5 font-sans text-sm text-zinc-700 last:pr-6 dark:text-zinc-300 sm:px-6">
                      {row.timeline}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile cards */}
        <div className="grid gap-4 md:hidden">
          {ROWS.map((row) => (
            <article
              key={row.engagement}
              className="rounded-2xl border border-zinc-200 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900/60"
            >
              <h3 className="font-sans text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
                {row.engagement}
              </h3>
              <dl className="mt-4 space-y-3">
                <div>
                  <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                    Best for
                  </dt>
                  <dd className="mt-1 font-sans text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {row.bestFor}
                  </dd>
                </div>
                <div className="flex flex-wrap gap-4">
                  <div>
                    <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                      Typical range
                    </dt>
                    <dd className="mt-1.5">
                      <span className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 font-sans text-[13px] font-medium text-primary">
                        {row.range}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                      Typical timeline
                    </dt>
                    <dd className="mt-1.5 font-sans text-sm text-zinc-700 dark:text-zinc-300">
                      {row.timeline}
                    </dd>
                  </div>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <p className="mt-6 max-w-3xl font-sans text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          Not sure which applies?{" "}
          <Link
            href="/contact"
            className="font-medium text-zinc-950 underline decoration-[#04E885]/60 underline-offset-4 transition hover:text-[#04E885] dark:text-white dark:hover:text-[#04E885]"
          >
            Start with a discovery call
          </Link>
          . We will tell you which model fits, including when the answer is the smaller one.
        </p>
      </div>
    </section>
  );
}
