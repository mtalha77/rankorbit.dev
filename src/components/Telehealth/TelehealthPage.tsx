import Image from "next/image";
import Link from "next/link";
import {
  ClipboardCheck,
  FileSearch,
  KeyRound,
  Repeat,
  ShieldCheck,
  Stethoscope,
  Video,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { DeviceShowcase } from "@/components/CaseStudyStory/DeviceShowcase";
import { ProductPreview } from "@/components/custom-software/product-preview";
import { UpworkProof } from "@/components/custom-software/upwork-proof";
import type { ServiceSubPageContent } from "@/components/DedicatedTeam/ServiceSubPage/types";
import { Footer } from "@/components/Footer/Footer";
import { getCaseStudy } from "@/lib/case-studies";
import { sectionPaddingX } from "@/lib/design";
import { builderFor } from "@/lib/industry-builder";

/**
 * Dedicated layout for /industries/telehealth-app-development.
 * Proof first (clients, numbers, shipped platforms), then our story, then how we build.
 * Copy for models, features, process and FAQs comes from the page's content file so the
 * visible text and the FAQ schema can never disagree.
 */

const WRAP = `mx-auto w-full max-w-[86rem] ${sectionPaddingX.portfolio}`;
const EYEBROW =
  "font-sans text-[13px] font-semibold tracking-[0.18em] text-[#049B56] uppercase dark:text-[#05FF85]";
const H2 =
  "mt-3 font-sans text-[2rem] leading-[1.12] font-bold text-[#0C1013] sm:text-[2.75rem] dark:text-white";
const LEAD = "mt-4 max-w-[44rem] font-sans text-[1.0625rem] leading-[1.65] text-[#52525C] sm:text-lg dark:text-zinc-300";
const CARD =
  "rounded-[1.5rem] border border-zinc-200 bg-white dark:border-white/10 dark:bg-[#111212]";

const LOGO_BY_NAME: Record<string, { src: string; width: number; height: number; className: string }> = {
  "Brello Health": { src: "/client-logos/brello.png", width: 924, height: 271, className: "h-5" },
  Snatched: { src: "/client-logos/snatched.png", width: 400, height: 70, className: "h-4" },
  Teledental: { src: "/client-logos/teledental-full.png", width: 1200, height: 287, className: "h-5" },
  "Caro Health": { src: "/client-logos/caro-health.png", width: 338, height: 74, className: "h-[1.125rem]" },
};

function ClientLogo({ name }: { name: string }) {
  const logo = LOGO_BY_NAME[name];
  if (!logo) return null;
  return (
    <span className="inline-flex h-10 shrink-0 items-center rounded-lg border border-zinc-200 bg-white px-3 dark:border-transparent">
      <Image src={logo.src} alt={`${name} logo`} width={logo.width} height={logo.height} unoptimized className={`w-auto ${logo.className}`} />
    </span>
  );
}

const CLIENT_LOGOS = [
  { name: "Brello Health", src: "/client-logos/brello.png", width: 924, height: 271, className: "h-6 sm:h-7" },
  { name: "Snatched", src: "/client-logos/snatched.png", width: 400, height: 70, className: "h-5 sm:h-6" },
  { name: "Teledental", src: "/client-logos/teledental-full.png", width: 1200, height: 287, className: "h-6 sm:h-7" },
  { name: "Caro Health", src: "/client-logos/caro-health.png", width: 338, height: 74, className: "h-5 sm:h-6" },
] as const;

const TRUST = [
  "5-star rating on Clutch",
  "Built for HIPAA requirements",
  "BAA signed on request",
  "You own the code",
] as const;

/** Every number is taken from a published case study or the Clutch profile. */
const PROOF = [
  { value: "4", label: "Live telehealth platforms", note: "Built or run by our team today" },
  { value: "5 months", label: "From new design to a live clinic", note: "Teledental" },
  { value: "10", label: "Approved milestones, delivered in order", note: "Teledental" },
  { value: "5.0", label: "Rating on Clutch", note: "Verified client review" },
] as const;

const PLATFORMS = [
  {
    slug: "brello-health",
    name: "Brello Health",
    role: "Dedicated engineering team",
    summary:
      "Our full-stack team works with Brello's CEO, CTO and in-house engineers across backend, frontend, payments and marketing pages.",
    tags: ["Online clinic", "Subscriptions", "Checkout"],
  },
  {
    slug: "teledental",
    name: "Teledental",
    role: "Built from scratch",
    summary:
      "A virtual dental clinic with onboarding, dashboards, on-demand video visits and payments, live in five months.",
    tags: ["Video visits", "On-demand matching", "Payments"],
  },
  {
    slug: "snatched",
    name: "Snatched",
    role: "Telehealth platform",
    summary: "A compliance-first telehealth platform for an online care brand.",
    tags: ["Online clinic", "Compliance-first"],
  },
  {
    slug: "caro-health",
    name: "Caro Health",
    role: "Membership platform",
    summary:
      "One web platform for a nationwide healthcare membership: sign-up, virtual visits, referrals and analytics.",
    tags: ["Membership", "Virtual visits", "Referrals"],
  },
] as const;

/** Real client quotes, shown as written by the client. */
const QUOTES = [
  {
    quote:
      "We needed booking, payments, dashboards, and video in one product. Rank Orbit Dev delivered the full telehealth system we run on.",
    person: "Dr. Ed",
    company: "Teledental",
  },
  {
    quote:
      "It went beyond basic telehealth. Referrals, analytics, and payments all sit in one product our team can actually use.",
    person: "Kevin",
    company: "Caro Health",
  },
] as const;

const MODEL_ICONS: LucideIcon[] = [Video, ClipboardCheck, Repeat, Zap];

const SAFEGUARDS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: FileSearch,
    title: "Patient data mapped first",
    text: "Before any code, we list every screen, database, log and outside service that will see patient data.",
  },
  {
    icon: ShieldCheck,
    title: "Vendors that sign a BAA",
    text: "Hosting, database, video, email and SMS services that touch patient data are chosen from providers that sign a Business Associate Agreement.",
  },
  {
    icon: KeyRound,
    title: "Role-based access",
    text: "Patients, providers and staff each get a role, and each person sees only what that role needs.",
  },
  {
    icon: Stethoscope,
    title: "Audit logs and encryption",
    text: "The product records who viewed or changed a record, and data is encrypted in transit and at rest.",
  },
];

function ArrowLink({ href, children, primary = false }: { href: string; children: React.ReactNode; primary?: boolean }) {
  return (
    <Link
      href={href}
      className={
        primary
          ? "inline-flex h-12 items-center gap-2 rounded-full bg-[#05FF85] px-6 font-sans text-base font-semibold text-[#0C1013] transition hover:bg-white"
          : "inline-flex h-12 items-center gap-2 rounded-full border border-white/35 px-6 font-sans text-base font-semibold text-white transition hover:border-white hover:bg-white/10"
      }
    >
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="mt-1 size-[18px] shrink-0 text-[#049B56] dark:text-[#05FF85]">
      <path d="m5 10.5 3.2 3.2L15 6.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TelehealthPage({ content }: { content: ServiceSubPageContent }) {
  const brello = getCaseStudy("brello-health");
  const builder = builderFor("Healthcare & Telehealth");
  const clinic = builder?.products[0];
  const sketchFeatures = builder && clinic ? builder.features.filter((f) => clinic.defaults.includes(f.id)) : [];

  return (
    <>
      {/* 1. Hero: promise, proof and product in one screen. Dark in both themes. */}
      <section className="relative overflow-hidden bg-[#070908] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] size-[46rem] rounded-full bg-[#05FF85]/[0.13] blur-[120px]"
        />
        <div className={`${WRAP} relative grid items-center gap-10 pt-32 pb-12 sm:pt-40 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14 lg:pb-16`}>
          <div>
            <p className="flex items-center gap-2 font-sans text-[13px] font-semibold tracking-[0.18em] text-white/85 uppercase">
              <span className="size-1.5 rounded-full bg-[#05FF85]" />
              Telehealth app development
            </p>
            <h1 className="mt-4 font-sans text-[2.4rem] leading-[1.08] font-bold sm:text-[3.4rem] lg:text-[3.75rem]">
              Telehealth app development company for{" "}
              <span className="text-[#05FF85]">virtual care brands</span>
            </h1>
            <p className="mt-5 max-w-[36rem] font-sans text-lg leading-[1.6] text-white/80 sm:text-xl">
              We build video visits, online clinics and subscription care for US startups and clinics. You get one senior team and you own the code.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ArrowLink href="/scope" primary>
                Scope your telehealth app
              </ArrowLink>
              <ArrowLink href="/contact">Book a call</ArrowLink>
            </div>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Why teams trust us">
              {TRUST.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#05FF85]/35 bg-[#05FF85]/10 px-3 py-1 font-sans text-[14px] font-medium text-[#d6ffe9]"
                >
                  <span aria-hidden>✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <UpworkProof onDark className="mt-6" />
          </div>

          <div className="relative mx-auto w-full max-w-[40rem]">
            {brello ? <DeviceShowcase desktop={brello.showcase[0]} phones={brello.phones} variant="card" /> : null}
            <p className="mt-3 text-center font-sans text-[14px] text-white/75">
              Shown: Brello Health, a live telehealth platform our team works on
            </p>
          </div>
        </div>

        <div className={`${WRAP} relative pb-12 lg:pb-16`}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/10 pt-7">
            <p className="w-full font-sans text-[13px] font-semibold tracking-[0.16em] text-white/60 uppercase sm:w-auto sm:pr-2">
              Telehealth teams we build for
            </p>
            {CLIENT_LOGOS.map((logo) => (
              <span key={logo.name} className="flex h-12 items-center rounded-xl bg-white px-4 sm:h-14 sm:px-5">
                <Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} unoptimized className={`w-auto ${logo.className}`} />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Proof in numbers */}
      <section aria-label="Proof in numbers" className="bg-[#F7F6F2] py-10 dark:bg-[#0a0a0a] sm:py-14">
        <ul className={`${WRAP} grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4`}>
          {PROOF.map((item) => (
            <li key={item.label} className={`${CARD} p-5 sm:p-6`}>
              <p className="font-sans text-[2.25rem] leading-none font-bold text-[#0C1013] sm:text-[3rem] dark:text-white">
                {item.value}
              </p>
              <p className="mt-3 font-sans text-base leading-snug font-semibold text-[#0C1013] dark:text-white">{item.label}</p>
              <p className="mt-1 font-sans text-[14px] text-[#757472] dark:text-zinc-400">{item.note}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Platforms we have built: the one place work is shown */}
      <section id="platforms" aria-labelledby="platforms-heading" className="bg-[#F7F6F2] pb-14 dark:bg-[#0a0a0a] sm:pb-20">
        <div className={WRAP}>
          <p className={EYEBROW}>Our telehealth work</p>
          <h2 id="platforms-heading" className={H2}>
            Telehealth platforms we have built
          </h2>
          <p className={LEAD}>Four virtual care products our team has built or runs today. Each links to the full case study.</p>

          <ul className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
            {PLATFORMS.map((platform) => {
              const study = getCaseStudy(platform.slug);
              return (
                <li key={platform.slug}>
                  <Link
                    href={`/projects/${platform.slug}`}
                    className={`${CARD} group flex h-full flex-col overflow-hidden transition duration-300 hover:border-[#05FF85]/70 hover:shadow-[0_30px_70px_-40px_rgba(5,255,133,0.55)]`}
                  >
                    <div className="px-6 pt-7 sm:px-8 sm:pt-8">
                      <div className="flex items-start justify-between gap-3">
                        <p className={`${EYEBROW} pt-3`}>{platform.role}</p>
                        <ClientLogo name={platform.name} />
                      </div>
                      <h3 className="mt-2 font-sans text-[1.6rem] leading-tight font-bold text-[#0C1013] sm:text-[1.9rem] dark:text-white">
                        {platform.name}
                      </h3>
                      <p className="mt-3 max-w-[34rem] font-sans text-base leading-[1.6] text-[#52525C] dark:text-zinc-300">
                        {platform.summary}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {platform.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-zinc-200 px-3 py-1 font-sans text-[13px] font-medium text-[#22211F] dark:border-white/15 dark:text-zinc-200"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6 flex flex-1 items-end justify-center px-6 pb-2 sm:px-10">
                      {study ? (
                        <div className="w-full max-w-[34rem]">
                          <DeviceShowcase desktop={study.showcase[0]} phones={study.phones} variant="card" />
                        </div>
                      ) : null}
                    </div>
                    <div className="flex items-center justify-end border-t border-zinc-200 px-6 py-4 sm:px-8 dark:border-white/10">
                      <span className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#0C1013] transition-[gap] group-hover:gap-3 dark:text-white">
                        Read the case study
                        <span aria-hidden className="text-[#049B56] dark:text-[#05FF85]">→</span>
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. Our story */}
      <section id="story" aria-labelledby="story-heading" className="bg-white py-14 dark:bg-[#070908] sm:py-20">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-14`}>
          <div>
            <p className={EYEBROW}>Our story in telehealth</p>
            <h2 id="story-heading" className={H2}>
              We work inside live telehealth companies every day
            </h2>
            <div className="mt-5 space-y-4 font-sans text-[1.0625rem] leading-[1.7] text-[#52525C] sm:text-lg dark:text-zinc-300">
              <p>
                Rank Orbit Dev started in 2023 and is now a team of 80+ people. Healthcare is where we do our deepest work. At Brello Health our engineers sit alongside the client&apos;s CEO, CTO and in-house team and ship across the main site, checkout, subscriptions and marketing pages.
              </p>
              <p>
                We built Teledental from a blank page into a live virtual dental clinic in five months, and built the platform behind a nationwide healthcare membership for Caro Health.
              </p>
              <p>
                That is why we plan a telehealth app around two things: the patient getting from sign-up to care without friction, and the provider working a full queue from one screen.
              </p>
            </div>
            <ul className="mt-6 space-y-2.5">
              {content.about.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 font-sans text-base font-medium text-[#0C1013] dark:text-white">
                  <Check />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            {QUOTES.map((item) => (
              <figure key={item.company} className={`${CARD} p-6 sm:p-8`}>
                <span aria-hidden className="font-sans text-5xl leading-none font-bold text-[#05C46C]">“</span>
                <blockquote className="mt-1 font-sans text-xl leading-[1.45] font-semibold text-[#0C1013] dark:text-white">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-3 font-sans text-base text-[#757472] dark:text-zinc-400">
                  <ClientLogo name={item.company} />
                  <span>
                    {item.person}, {item.company}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Care models */}
      <section id="models" aria-labelledby="models-heading" className="bg-[#F7F6F2] py-14 dark:bg-[#0a0a0a] sm:py-20">
        <div className={WRAP}>
          <p className={EYEBROW}>{content.whyChooseService.badge}</p>
          <h2 id="models-heading" className={H2}>
            The telehealth models we build
          </h2>
          <p className={LEAD}>{content.whyChooseService.description}</p>
          <ul className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.whyChooseService.items.map((item, index) => {
              const Icon = MODEL_ICONS[index % MODEL_ICONS.length];
              return (
                <li key={item.title} className={`${CARD} p-6`}>
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-[#05FF85]/15 text-[#049B56] dark:text-[#05FF85]">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-sans text-xl leading-snug font-bold text-[#0C1013] dark:text-white">{item.title}</h3>
                  <p className="mt-2 font-sans text-base leading-[1.6] text-[#52525C] dark:text-zinc-300">{item.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 6. What goes into the app, with a product sketch */}
      <section id="features" aria-labelledby="features-heading" className="bg-white py-14 dark:bg-[#070908] sm:py-20">
        <div className={`${WRAP} grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14`}>
          <div>
            <p className={EYEBROW}>{content.features.badge}</p>
            <h2 id="features-heading" className={H2}>
              {content.features.title}
            </h2>
            <p className={LEAD}>{content.features.description}</p>
            <ul className="mt-7 divide-y divide-zinc-200 dark:divide-white/10">
              {content.features.items.map((item) => (
                <li key={item.title} className="flex items-start gap-3 py-4">
                  <Check />
                  <div>
                    <h3 className="font-sans text-lg font-bold text-[#0C1013] dark:text-white">{item.title}</h3>
                    <p className="mt-1 font-sans text-base leading-[1.6] text-[#52525C] dark:text-zinc-300">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:sticky lg:top-28">
            <div className="rounded-[1.5rem] bg-[#0C1013] p-5 sm:p-7">
              <p className="font-sans text-[12px] font-semibold tracking-[0.16em] text-[#05FF85] uppercase">Example scope</p>
              <p className="mt-1 font-sans text-xl font-bold text-white">{clinic?.label ?? "Online clinic"}</p>
              <div className="mt-5">
                <ProductPreview appName={builder?.appName ?? "Your care platform"} features={sketchFeatures} emptyText="" />
              </div>
              <p className="mt-5 font-sans text-[14px] leading-[1.5] text-white/65">
                A sketch of a typical online clinic scope. Build your own in two minutes.
              </p>
              <Link
                href="/industries"
                className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-[#05FF85] px-5 font-sans text-[15px] font-semibold text-[#0C1013] transition hover:bg-white"
              >
                Sketch your own scope
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HIPAA */}
      <section id="hipaa" aria-labelledby="hipaa-heading" className="bg-[#F7F6F2] py-14 dark:bg-[#0a0a0a] sm:py-20">
        <div className={WRAP}>
          <p className={EYEBROW}>Patient data</p>
          <h2 id="hipaa-heading" className={H2}>
            Built for HIPAA requirements from the first sprint
          </h2>
          <p className={LEAD}>
            No developer can make a company HIPAA compliant on its own, and nobody is HIPAA certified. What we control is how the product is built, and these four steps are part of every telehealth project.
          </p>
          <ul className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SAFEGUARDS.map(({ icon: Icon, title, text }) => (
              <li key={title} className={`${CARD} flex items-start gap-4 p-6`}>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#05FF85]/15 text-[#049B56] dark:text-[#05FF85]">
                  <Icon className="size-6" aria-hidden />
                </span>
                <div>
                  <h3 className="font-sans text-xl font-bold text-[#0C1013] dark:text-white">{title}</h3>
                  <p className="mt-1.5 font-sans text-base leading-[1.6] text-[#52525C] dark:text-zinc-300">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Process */}
      <section id="process" aria-labelledby="process-heading" className="bg-white py-14 dark:bg-[#070908] sm:py-20">
        <div className={WRAP}>
          <p className={EYEBROW}>{content.process.badge}</p>
          <h2 id="process-heading" className={H2}>
            {content.process.title}
          </h2>
          <p className={LEAD}>{content.process.description}</p>
          <ol className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {content.process.steps.map((step) => (
              <li key={step.number} className={`${CARD} p-6`}>
                <span className="flex size-12 items-center justify-center rounded-full border-2 border-[#05C46C] font-sans text-lg font-bold text-[#049B56] dark:text-[#05FF85]">
                  {step.number}
                </span>
                <h3 className="mt-5 font-sans text-lg leading-snug font-bold text-[#0C1013] dark:text-white">{step.title}</h3>
                <p className="mt-2 font-sans text-[15px] leading-[1.6] text-[#52525C] dark:text-zinc-300">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. FAQs */}
      <section id="faqs" aria-labelledby="faqs-heading" className="bg-[#F7F6F2] py-14 dark:bg-[#0a0a0a] sm:py-20">
        <div className={`${WRAP} max-w-[60rem]`}>
          <p className={EYEBROW}>{content.faqs.badge}</p>
          <h2 id="faqs-heading" className={H2}>
            Telehealth app development: common questions
          </h2>
          <div className="mt-8 space-y-3">
            {content.faqs.items.map((faq, index) => (
              <details key={faq.id} open={index === 0} className={`${CARD} group px-6 py-5`}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-lg font-bold text-[#0C1013] dark:text-white [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span aria-hidden className="text-2xl leading-none text-[#049B56] transition-transform group-open:rotate-45 dark:text-[#05FF85]">
                    +
                  </span>
                </summary>
                <p className="mt-3 font-sans text-base leading-[1.65] text-[#52525C] dark:text-zinc-300">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
