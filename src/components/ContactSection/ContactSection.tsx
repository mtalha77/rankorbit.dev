"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Facebook, Instagram, Mail, Phone, X, Youtube } from "lucide-react";
import { ArrowIcon } from "@/components/icons/ArrowIcon";
import { ProgressButton } from "@/components/motion/ProgressButton";

function sanitizeName(value: string) {
  return value.replace(/[0-9]/g, "");
}

const CONTACT_INFO = {
  phoneDisplay: "(929) 506 9779",
  phoneTel: "+19295069779",
  email: "hello@rankorbit.dev",
};

function PinterestGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M12.04 0C5.408 0 .036 5.372.036 11.986c0 5.084 3.163 9.463 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.719-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.378l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C24.025 5.372 18.647.001 12.04.001V0z"
      />
    </svg>
  );
}

const SOCIAL_ICON_LINKS: {
  href: string;
  label: string;
  Icon: LucideIcon | typeof PinterestGlyph;
}[] = [
  { href: "https://www.facebook.com/profile.php?id=61590423808771", label: "Facebook", Icon: Facebook },
  { href: "https://www.instagram.com/rankorbit.dev/", label: "Instagram", Icon: Instagram },
  { href: "https://www.pinterest.com/rankorbitdev/", label: "Pinterest", Icon: PinterestGlyph },
  { href: "https://x.com/rankorbitdev", label: "X (Twitter)", Icon: X },
  { href: "https://www.youtube.com/channel/UC89yZhFeYTxv7JMxNBOn4cw", label: "YouTube", Icon: Youtube },
];

const ICON_CHIP =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#04E885] text-zinc-950 shadow-sm";

function ContactDetailRow({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className={`${ICON_CHIP} mt-0.5`} aria-hidden>
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>
      <div className="min-w-0">
        <div className="font-sans text-base font-bold leading-snug text-zinc-900 dark:text-white sm:text-lg">{children}</div>
        <p className="mt-1 font-sans text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
      </div>
    </div>
  );
}

const FORM_FIELDS = [
  { id: "name", num: "01", label: "Name", placeholder: "Your full name", type: "text" as const },
  { id: "email", num: "02", label: "Email", placeholder: "you@company.com", type: "email" as const },
  { id: "company", num: "03", label: "Product or business name", placeholder: "Your product or business", type: "text" as const },
  { id: "phone", num: "04", label: "Phone number (optional)", placeholder: "(555) 555-0100", type: "tel" as const },
  {
    id: "project",
    num: "05",
    label: "One line describing the project",
    placeholder: "What are you building?",
    type: "text" as const,
  },
  {
    id: "budget",
    num: "06",
    label: "Budget range",
    placeholder: "Choose a range",
    type: "select" as const,
    options: ["Under $15k", "$15k – $50k", "$50k – $100k", "$100k+", "Not sure yet"],
  },
  {
    id: "timeline",
    num: "07",
    label: "Timeline",
    placeholder: "Choose a timeline",
    type: "select" as const,
    options: ["ASAP", "1–2 months", "3–6 months", "6+ months", "Flexible"],
  },
];

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const inputClassName =
  "min-h-[2.75rem] w-full border-b border-zinc-400 bg-transparent py-2 font-sans text-sm text-zinc-900 outline-none placeholder:text-zinc-500 focus:border-zinc-600 dark:border-zinc-600 dark:text-white dark:focus:border-zinc-400";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    setSending(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || name || "").trim(),
          email: String(data.get("email") || "").trim(),
          company: String(data.get("company") || "").trim(),
          phone: String(data.get("phone") || "").trim(),
          project: String(data.get("project") || "").trim(),
          budget: String(data.get("budget") || "").trim(),
          timeline: String(data.get("timeline") || "").trim(),
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        setError(result?.error || "Could not send message. Try again.");
        return;
      }

      setSubmitted(true);
      form.reset();
      setName("");
    } catch {
      setError("Could not send message. Try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="w-full border-t border-zinc-200 bg-zinc-100 dark:border-zinc-800/50 dark:bg-[#0a0a0a]">
      <div className="mx-auto max-w-[120rem] px-4 pt-[5.75rem] pb-10 sm:px-6 sm:pt-[6.25rem] sm:pb-14 md:px-8 md:pt-[7rem] md:pb-16">
        <h1 className="font-sans text-3xl font-bold uppercase leading-tight tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl lg:text-6xl">
          Tell us what you&apos;re building.
        </h1>
        <p className="mt-4 max-w-xl font-sans text-base text-zinc-600 dark:text-zinc-400 sm:text-lg">
          A thirty minute call, no pitch deck. You will leave with a rough scope and a realistic timeline.
        </p>
      </div>

      <div id="contact-form" className="mx-auto max-w-[120rem] px-4 pb-12 sm:px-6 md:px-8 md:pb-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-8">
            {FORM_FIELDS.map((field) => (
              <div
                key={field.id}
                className={`flex flex-col gap-2${field.id === "project" ? " md:col-span-2" : ""}`}
              >
                <label htmlFor={field.id} className="flex items-baseline gap-2 font-sans text-sm font-medium text-zinc-900 dark:text-white">
                  <span className="text-zinc-500">{field.num}</span>
                  <span>{field.label}</span>
                </label>
                {field.type === "select" ? (
                  <div className="relative">
                    <select
                      id={field.id}
                      name={field.id}
                      className="min-h-[2.75rem] w-full appearance-none border-b border-zinc-400 bg-transparent py-2 pr-8 font-sans text-sm text-zinc-900 outline-none placeholder:text-zinc-500 focus:border-zinc-600 dark:border-zinc-600 dark:text-white dark:focus:border-zinc-400 [&>option]:bg-white dark:[&>option]:bg-[#0a0a0a]"
                      required
                    >
                      <option value="" className="text-zinc-500">
                        {field.placeholder}
                      </option>
                      {field.options?.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-zinc-500">
                      <ChevronDownIcon />
                    </span>
                  </div>
                ) : field.id === "name" ? (
                  <input
                    id={field.id}
                    name={field.id}
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={field.placeholder}
                    value={name}
                    onChange={(e) => setName(sanitizeName(e.target.value))}
                    onKeyDown={(e) => {
                      if (e.key.length === 1 && /[0-9]/.test(e.key)) e.preventDefault();
                    }}
                    className={inputClassName}
                  />
                ) : (
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    required={field.id !== "phone"}
                    autoComplete={field.id === "email" ? "email" : field.id === "company" ? "organization" : field.id === "phone" ? "tel" : undefined}
                    placeholder={field.placeholder}
                    className={inputClassName}
                  />
                )}
              </div>
            ))}

            <div className="md:col-span-2">
              <ProgressButton
                state={submitted ? "done" : sending ? "sending" : "idle"}
                doneLabel="Message sent"
                className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-none border border-zinc-400 bg-transparent px-6 py-3 font-sans text-sm font-medium uppercase tracking-wide text-zinc-900 transition-colors hover:border-[#04E885] hover:text-[#04E885] focus:outline-none focus:ring-2 focus:ring-[#04E885]/60 disabled:cursor-default dark:border-white/30 dark:text-white dark:hover:border-[#04E885] dark:hover:text-[#04E885] sm:w-fit sm:justify-start"
              >
                Send message
                <ArrowIcon />
              </ProgressButton>
              {submitted ? (
                <p className="mt-3 font-sans text-sm font-medium uppercase tracking-wide text-violet-400">
                  Thank you. We&apos;ll be in touch.
                </p>
              ) : null}
              {error ? (
                <p className="mt-3 font-sans text-sm text-red-500 dark:text-red-400">
                  {error}
                </p>
              ) : null}
              <p className="mt-4 font-sans text-sm text-zinc-500 dark:text-zinc-400">
                We reply to every enquiry within one working day.
              </p>
            </div>
          </form>

          <div className="flex flex-col gap-8 border-t border-zinc-200 pt-8 dark:border-zinc-800/50 lg:border-t-0 lg:border-l lg:border-zinc-200 lg:pl-12 lg:pt-0 dark:lg:border-zinc-800/50">
            <ContactDetailRow icon={Phone} label="Contact Number">
              <a
                href={`tel:${CONTACT_INFO.phoneTel}`}
                className="transition-colors hover:text-[#04E885]"
                aria-label={`Call ${CONTACT_INFO.phoneDisplay}`}
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
            </ContactDetailRow>
            <ContactDetailRow icon={Mail} label="Email Address">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_INFO.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all transition-colors hover:text-[#04E885]"
                aria-label={`Email ${CONTACT_INFO.email} in Gmail`}
              >
                {CONTACT_INFO.email}
              </a>
            </ContactDetailRow>
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-zinc-500">Follow us</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SOCIAL_ICON_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`${ICON_CHIP} transition hover:bg-[#03c977]`}
                  >
                    {Icon === PinterestGlyph ? (
                      <PinterestGlyph className="h-4 w-4" />
                    ) : (
                      <Icon className="h-4 w-4" strokeWidth={2} aria-hidden />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
