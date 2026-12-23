import Image from "next/image";
import { OpenScopeButton } from "@/components/custom-software/scope-form";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/custom-software/scroll-reveal";

const tools = [
  "Spreadsheets",
  "CRM",
  "Forms",
  "Zapier",
  "Invoicing",
  "Support desk",
  "Email",
  "Dashboards",
  "Slack",
  "Accounting",
];

const checks = [
  "Deals → Quote → Send flow",
  "Custom reporting cut, quotes added",
  "Founder walked through twice",
];

const bars = [32, 46, 38, 58, 70, 84, 100];

const audit = [
  { old: "47 failing tests", next: "0 failing tests" },
  { old: "12 critical bugs", next: "Patched and reviewed" },
  { old: "Legacy stack", next: "Full-stack stable" },
];

const launch = [
  { title: "UI/UX design", state: "Signed off" },
  { title: "Backend & APIs", state: "Live" },
  { title: "Cloud deployment", state: "Secure" },
];

function Card({
  className = "",
  tone,
  children,
}: {
  className?: string;
  tone: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className={`flex h-full flex-col rounded-[24px] p-4 shadow-[0_18px_40px_-28px_rgba(12,16,19,0.28)] ring-1 ring-[#0C1013]/6 sm:p-5 ${tone} ${className}`}
    >
      {children}
    </article>
  );
}

function Title({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-heading text-[20px] leading-[1.15] font-bold tracking-[-0.03em] text-[#0C1013]">
      {children}
    </h3>
  );
}

function Copy({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 text-[15px] leading-[1.5] text-[#555555]">{children}</p>;
}

export function SoftwareSection() {
  return (
    <section id="services" className="relative z-10 px-4 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="flex items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-[#0C1013] uppercase">
            <span className="size-1.5 rounded-full bg-[#05FF85]" />
            Services & solutions
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <h2 className="mx-auto mt-3 max-w-5xl text-center font-heading text-[26px] leading-[1.28] font-black tracking-[-0.02em] [word-spacing:0.07em] text-[#0C1013] sm:text-[44px] sm:leading-[1.22]">
            <span className="min-[1100px]:block">Software to improve your business,</span>{" "}
            <span className="min-[1100px]:block">or bring a new one to market.</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.14}>
          <p className="mx-auto mt-5 max-w-2xl text-center text-[16px] leading-[1.55] text-[#555555] sm:text-[17px]">
            Work with a senior product and engineering team that plans, designs
            and builds the right software from day one, without the time, cost or
            headache of hiring in-house.
          </p>
        </ScrollReveal>

        <ScrollRevealStagger
          className="mt-10 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-12"
          stagger={0.12}
          delay={0.05}
        >
          <ScrollRevealItem className="min-w-0 lg:col-span-7" y={40} scale={0.96}>
          <Card tone="bg-[#F3FBF6]" className="min-w-0 overflow-hidden h-full">
            <div className="grid h-full min-w-0 items-center gap-4 lg:grid-cols-[minmax(200px,240px)_minmax(0,1fr)]">
              <div>
                <Title>
                  One unified platform instead of
                  <br /> ten disconnected tools
                </Title>
                <Copy>
                  Replace messy spreadsheets and SaaS subscriptions. We build
                  secure, private portals dedicated to your operations. Eliminates
                  manual errors, protects critical records, and saves your team
                  hours every day.
                </Copy>
              </div>
              <div className="flex min-w-0 flex-col items-stretch gap-2.5 rounded-[18px] bg-[#F5F7F6] p-2.5 sm:flex-row sm:p-3">
                <ul className="grid w-full grid-cols-2 gap-1.5 sm:flex sm:w-[124px] sm:shrink-0 sm:flex-col sm:justify-center">
                  {tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-lg bg-white px-3 py-1.5 text-left text-[11px] leading-none font-medium text-[#555555]"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
                <span className="flex size-8 shrink-0 rotate-90 items-center justify-center self-center rounded-full bg-[#0C1013] text-white sm:rotate-0">
                  <svg viewBox="0 0 20 20" className="size-4" aria-hidden>
                    <path
                      d="M4 10h12M11.5 5.5 16 10l-4.5 4.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="flex min-w-0 flex-1 flex-col justify-center rounded-2xl bg-white px-4 py-4">
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-1.5 shrink-0 rounded-full bg-[#0C1013]" />
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#0C1013]">
                        <span className="size-1.5 shrink-0 rounded-full bg-[#05FF85]" />
                        One source of truth
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-[#555555]">ops@yourcompany.com</p>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#0C1013]/8 pt-3">
                    <div>
                      <p className="font-heading text-[20px] leading-none font-bold text-[#0C1013]">$2.4M</p>
                      <p className="mt-1 text-[11px] text-[#555555]">Open pipeline</p>
                    </div>
                    <div>
                      <p className="font-heading text-[20px] leading-none font-bold text-[#0C1013]">412</p>
                      <p className="mt-1 text-[11px] text-[#555555]">Jobs today</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          </ScrollRevealItem>

          <ScrollRevealItem className="lg:col-span-5" y={40} scale={0.96}>
          <Card tone="bg-[#F4F7FC]" className="h-full">
            <Title>See it working before you commit</Title>
            <Copy>
              We turn your rough notes and vision into an interactive prototype.
              You can test your product flow and adjust features in early
              development before building.
            </Copy>
            <div className="mt-4 flex flex-1 flex-col rounded-2xl bg-[#F5F7F6] p-2.5 sm:p-3">
              <div className="flex items-center justify-between text-[11px] text-[#555555]">
                <span>Prototype · round 2</span>
                <span>14 screens</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { active: false, widths: ["w-3/5", "w-4/5"] },
                  { active: true, widths: ["w-3/5", "w-4/5", "w-2/3"] },
                  { active: false, widths: ["w-3/5", "w-4/5"] },
                ].map((screen, index) => (
                  <span
                    key={index}
                    className={`flex h-14 flex-col justify-center gap-1.5 rounded-lg px-2.5 ${
                      screen.active
                        ? "border border-[#05C46C] bg-gradient-to-br from-[#E7FFF3] to-[#7DFFC0]"
                        : "bg-white"
                    }`}
                  >
                    {screen.widths.map((width) => (
                      <span
                        key={width}
                        className={`h-1.5 rounded-full ${width} ${
                          screen.active ? "bg-[#05C46C]/35" : "bg-[#E3E5E8]"
                        }`}
                      />
                    ))}
                  </span>
                ))}
              </div>
              <ul className="mt-3 space-y-2">
                {checks.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[12px] leading-none text-[#0C1013]">
                    <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#05FF85] text-[10px] font-bold">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="min-h-3 flex-1" />
              <div className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <Image
                    src="/custom-software/avatar-rj.png"
                    alt="" aria-hidden
                    width={64}
                    height={64}
                    className="size-8 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-[#0C1013]">Approved for build</p>
                    <p className="mt-0.5 text-[11px] text-[#555555]">Signed off · week 5</p>
                  </div>
                </div>
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#05FF85] text-[11px] font-bold text-[#0C1013]">
                  ✓
                </span>
              </div>
            </div>
          </Card>
          </ScrollRevealItem>

          <ScrollRevealItem className="lg:col-span-4" y={40} scale={0.96}>
          <Card tone="bg-[#F7F8F2]" className="h-full">
            <div className="lg:min-h-[128px]">
              <Title>Launch a product people pay for</Title>
              <Copy>
                An MVP scoped tight enough to ship, real enough to sell and raise
                on, and built to grow into the full product.
              </Copy>
            </div>
            <div className="mt-4 flex flex-1 flex-col rounded-2xl bg-[#F5F7F6] p-2.5 sm:p-3">
              <div className="flex items-center justify-between gap-3 text-[11px]">
                <span className="flex items-center gap-1.5 font-medium text-[#0C1013]">
                  <span className="size-1.5 rounded-full bg-[#05FF85]" />
                  Live · v1.0
                </span>
                <span className="text-[#555555]">Launch week</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white px-3 py-2.5">
                  <p className="text-[11px] text-[#555555]">Active users</p>
                  <p className="mt-1 font-heading text-[22px] leading-none font-bold text-[#0C1013]">1,284</p>
                </div>
                <div className="rounded-xl bg-white px-3 py-2.5">
                  <p className="text-[11px] text-[#555555]">MRR</p>
                  <p className="mt-1 font-heading text-[22px] leading-none font-bold text-[#0C1013]">$18.4k</p>
                </div>
              </div>
              <div className="mt-3 flex h-16 items-end gap-1.5">
                {bars.map((height, index) => (
                  <span
                    key={index}
                    className="flex-1 rounded-[4px] bg-gradient-to-t from-[#049B56] to-[#C8FFE4]"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </Card>
          </ScrollRevealItem>

          <ScrollRevealItem className="lg:col-span-4" y={40} scale={0.96}>
          <Card tone="bg-[#F8F4F1]" className="h-full">
            <div className="lg:min-h-[128px]">
              <Title>Modifying Existing Products</Title>
              <Copy>
                We audit your repository, refactor buggy code, and upgrade your
                system to full-stack stability. Protect your prior investment and
                turn unstable code into ready software.
              </Copy>
            </div>
            <div className="mt-4 flex flex-1 flex-col rounded-2xl bg-[#F5F7F6] p-2.5 sm:p-3">
              <div className="flex items-center justify-between text-[11px] text-[#555555]">
                <span>Repository audit</span>
                <span>Old → new</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white px-3 py-2.5">
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-[#8A5A3B] uppercase">
                    Unstable
                  </p>
                  <p className="mt-1.5 text-[12px] leading-snug text-[#555555]">
                    Legacy repo, failing builds
                  </p>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-[#E7FFF3] to-[#7DFFC0] px-3 py-2.5">
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-[#049B56] uppercase">
                    Ready
                  </p>
                  <p className="mt-1.5 text-[12px] leading-snug font-medium text-[#0C1013]">
                    Full-stack stable
                  </p>
                </div>
              </div>
              <ul className="mt-auto space-y-2 border-t border-[#0C1013]/8 pt-3">
                {audit.map((item) => (
                  <li key={item.old} className="flex items-center justify-between gap-3 text-[12px]">
                    <span className="min-w-0 text-[#555555] line-through decoration-[#555555]/40">
                      {item.old}
                    </span>
                    <span className="shrink-0 font-medium text-[#0C1013]">{item.next}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
          </ScrollRevealItem>

          <ScrollRevealItem className="lg:col-span-4" y={40} scale={0.96}>
          <Card tone="bg-[#F3F6F8]" className="h-full">
            <div className="lg:min-h-[128px]">
              <Title>Complete build and launch</Title>
              <Copy>
                You can stay focused on commercial growth while one accountable
                engineering crew handles the complete UI/UX design, backend logic,
                API integrations, and secure cloud deployment. Everything lives in
                your private repository from day one.
              </Copy>
            </div>
            <ul className="mt-4 flex flex-1 flex-col gap-2">
              {launch.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#F5F7F6] px-3 py-2.5"
                >
                  <span className="text-[12px] leading-snug text-[#0C1013]">{item.title}</span>
                  <span className="shrink-0 text-[11px] font-medium text-[#555555]">{item.state}</span>
                </li>
              ))}
              <li className="flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-[#E7FFF3] to-[#8CF5C0] px-3 py-2.5">
                <span className="text-[12px] leading-snug font-medium text-[#0C1013]">
                  Private repository
                </span>
                <span className="shrink-0 text-[11px] font-medium text-[#0C1013]">Yours from day one</span>
              </li>
            </ul>
          </Card>
          </ScrollRevealItem>
        </ScrollRevealStagger>

        <ScrollReveal delay={0.1} className="mt-8 flex justify-center">
          <OpenScopeButton className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#0C1013] px-6 text-[15px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013]">
            Talk through what you need to build
            <svg viewBox="0 0 20 20" className="size-4" aria-hidden>
              <path
                d="M4 10h12M11.5 5.5 16 10l-4.5 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </OpenScopeButton>
        </ScrollReveal>
      </div>
    </section>
  );
}
