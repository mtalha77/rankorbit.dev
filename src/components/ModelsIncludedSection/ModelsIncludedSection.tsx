const STANDARDS = [
  {
    title: "Weekly delivery rhythm",
    body: "Short feedback loops, clear milestones, and a written progress report every week. You never wait until launch day to find out where things stand.",
  },
  {
    title: "Transparent scope and ownership",
    body: "You always know what is in scope, what is coming next, and who is responsible for it. Anything outside the agreed scope is quoted before it is built, never after.",
  },
  {
    title: "Quality guardrails",
    body: "QA, performance testing and cross device checks on every release, against maintainable implementation standards rather than whatever ships fastest.",
  },
  {
    title: "Security-minded delivery",
    body: "Access on a least privilege basis, secure credential handling, and safe defaults applied from the first commit rather than retrofitted before launch.",
  },
  {
    title: "Handover that scales",
    body: "Clean structure, reusable components and real documentation, so your own team or your next partner can pick the work up without a rebuild.",
  },
  {
    title: "Support after launch",
    body: "Post launch support is included or available on every model, scaled to the engagement rather than sold as an afterthought.",
  },
] as const;

export function ModelsIncludedSection() {
  return (
    <section className="w-full bg-zinc-100 px-4 pb-20 dark:bg-[#0a0a0a] sm:px-6 md:px-8">
      <div className="mx-auto max-w-[120rem]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.45fr_0.55fr] md:gap-14">
          <div>
            <h2 className="font-sans text-2xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-3xl md:text-4xl">
              What stays the same, whichever model you choose.
            </h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              The engagement structure changes. The way we work does not.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {STANDARDS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200 bg-white/90 p-5 ring-1 ring-zinc-200/80 backdrop-blur-md dark:border-white/5 dark:bg-zinc-900/40 dark:ring-white/5"
              >
                <p className="font-sans text-sm font-semibold text-zinc-900 dark:text-white">{item.title}</p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
