"use client";

import Image from "next/image";
import { OpenScopeButton, useScopeForm } from "@/components/custom-software/scope-form";
import {
  ScrollReveal,
  ScrollRevealItem,
  ScrollRevealStagger,
} from "@/components/custom-software/scroll-reveal";

function Card({
  className = "",
  tone,
  onClick,
  children,
}: {
  className?: string;
  tone: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <article
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`flex h-full flex-col rounded-[24px] p-4 shadow-[0_10px_32px_rgba(12,16,19,0.10)] ring-1 ring-[#0C1013]/6 sm:p-7 ${
        onClick ? "cursor-pointer transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(12,16,19,0.14)]" : ""
      } ${tone} ${className}`}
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

function CardImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative min-h-[220px] flex-1 overflow-hidden rounded-[18px] bg-white shadow-[0_10px_28px_-20px_rgba(12,16,19,0.35)] ring-1 ring-[#0C1013]/6 ${className}`}
    >
      <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
    </div>
  );
}

export function IndustriesSection() {
  const openForm = useScopeForm();

  function startIndustry(industry: string) {
    openForm({ industry, step: 2 });
  }

  return (
    <section id="industries" className="relative z-10 px-4 py-10 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <p className="flex items-center justify-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-[#0C1013] uppercase">
            <span className="size-1.5 rounded-full bg-[#05FF85]" />
            Industries We Served
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <h2 className="mx-auto mt-3 max-w-5xl text-center font-heading text-[26px] leading-[1.28] font-black tracking-[-0.02em] [word-spacing:0.07em] text-[#0C1013] sm:text-[44px] sm:leading-[1.22]">
            Turn your ideas into real software built by engineers who already know
            your industry.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.14}>
          <p className="mx-auto mt-5 max-w-2xl text-center text-[16px] leading-[1.55] text-[#555555] sm:text-[17px]">
            You shouldn&apos;t have to spend weeks teaching developers how your
            business works. We bring proven experience and turn your ideas into
            private software you own.
          </p>
        </ScrollReveal>

        <ScrollRevealStagger
          className="mt-10 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-12"
          stagger={0.12}
          delay={0.05}
        >
          <ScrollRevealItem className="min-w-0 lg:col-span-7" y={40} scale={0.96}>
            <Card
              tone="bg-[#F5F7F6]"
              className="h-full min-w-0 overflow-hidden lg:min-h-[520px]"
              onClick={() => startIndustry("Healthcare & Telehealth")}
            >
              <div className="grid h-full min-w-0 gap-6 lg:grid-cols-[minmax(210px,250px)_minmax(0,1fr)]">
                <div className="flex flex-col">
                  <Title>
                    Healthcare &amp;
                    <br /> Telehealth
                  </Title>
                  <Copy>
                    Custom, private healthcare platforms that unify your
                    operations into one secure system.
                  </Copy>
                  <ul className="mt-4 space-y-2.5">
                    {[
                      "HIPAA compliant with encrypted data security",
                      "Eliminates fragmented tools & record errors",
                      "Complete software ownership with zero recurring fees",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13px] leading-snug text-[#0C1013]"
                      >
                        <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#C8FFE4] to-[#3E9BB8] text-[10px] font-bold">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <CardImage
                  src="/custom-software/industries/healthcare.jpg"
                  alt="Doctor for healthcare and telehealth"
                  className="lg:min-h-[360px]"
                />
              </div>
            </Card>
          </ScrollRevealItem>

          <ScrollRevealItem className="lg:col-span-5" y={40} scale={0.96}>
            <Card
              tone="bg-[#F5F7F6]"
              className="h-full lg:min-h-[520px]"
              onClick={() => startIndustry("Hospitality & Real estate")}
            >
              <Title>Hospitality &amp; Real estate</Title>
              <Copy>
                Private platforms combining automated work-order dispatch, lease
                tracking, and direct payments with zero recurring software fees.
              </Copy>
              <CardImage
                src="/custom-software/industries/hospitality-real-estate.jpg"
                alt="Property manager using hospitality and real estate software"
                className="mt-5"
              />
            </Card>
          </ScrollRevealItem>

          <ScrollRevealItem className="lg:col-span-4" y={40} scale={0.96}>
            <Card
              tone="bg-[#F5F7F6]"
              className="h-full"
              onClick={() => startIndustry("Coaching Web & Apps")}
            >
              <div className="lg:min-h-[120px]">
                <Title>Coaching Web &amp; Apps</Title>
                <Copy>
                  Branded web &amp; mobile coaching platforms that replace 4–5
                  disconnected SaaS subscriptions with one premium client
                  experience app you own.
                </Copy>
              </div>
              <CardImage
                src="/custom-software/industries/coaching-fitness.jpg"
                alt="Fitness coach and client using a coaching app"
                className="mt-5 min-h-[180px]"
              />
            </Card>
          </ScrollRevealItem>

          <ScrollRevealItem className="lg:col-span-4" y={40} scale={0.96}>
            <Card
              tone="bg-[#F5F7F6]"
              className="h-full"
              onClick={() => startIndustry("Custom Platforms & Marketplaces")}
            >
              <div className="lg:min-h-[120px]">
                <Title>Custom Platforms &amp; Marketplaces</Title>
                <Copy>
                  Custom multi-sided marketplaces and custom platforms built
                  around your idea with seamless user experience matching and
                  rich features.
                </Copy>
              </div>
              <CardImage
                src="/custom-software/industries/platforms.jpg"
                alt="Custom platforms and marketplaces"
                className="mt-5 min-h-[180px]"
              />
            </Card>
          </ScrollRevealItem>

          <ScrollRevealItem className="lg:col-span-4" y={40} scale={0.96}>
            <Card
              tone="bg-[#0C1013]"
              className="h-full text-white"
              onClick={() => startIndustry("Something Else")}
            >
              <div className="lg:min-h-[120px]">
                <Title>
                  <span className="text-white">Have a Unique Idea?</span>
                </Title>
                <Copy>
                  <span className="text-white/70">
                    Stop letting your great ideas stay stuck in a notebook. We
                    turn your concept into real software with 100% IP ownership
                    in your repository from day one.
                  </span>
                </Copy>
              </div>
              <CardImage
                src="/custom-software/industries/unique-idea.jpg"
                alt="Founder turning a unique idea into software"
                className="mt-5 min-h-[180px]"
              />
            </Card>
          </ScrollRevealItem>
        </ScrollRevealStagger>

        <ScrollReveal delay={0.1} className="mt-8 flex justify-center">
          <OpenScopeButton className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#0C1013] px-6 text-[15px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013]">
            Talk through your industry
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
