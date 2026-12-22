"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import {
  INDUSTRIES,
  normalizeIndustry,
  servicesForIndustry,
} from "@/lib/industries";
import {
  emptyScopeLead,
  writeScopeLeadToStorage,
} from "@/lib/scope-lead";
import {
  RESCUE_PROBLEM_OPTIONS,
  SCOPE_BUDGET_OPTIONS,
  SCOPE_SERVICE_OPTIONS,
} from "@/lib/scope-form-options";
import { csdScopeFieldClass as fieldClass } from "@/lib/design/classes";
import { builderFor, featureSummary, INDUSTRY_BUILDER } from "@/lib/industry-builder";
import { ProductPreview } from "@/components/custom-software/product-preview";

const ROLE_OPTIONS = ["I am the decision maker", "Someone else decides"] as const;

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  project: "",
};

type Step = 1 | 2 | 3 | 4;
type FormState = typeof emptyForm;
type StepKind = "industry" | "service" | "budget" | "contact";

export type OpenScopeFormOptions = {
  step?: Step;
  service?: string;
  industry?: string;
};

type OpenScopeForm = (options?: Step | OpenScopeFormOptions) => void;

const ScopeFormContext = createContext<OpenScopeForm | null>(null);

export function useScopeForm() {
  const open = useContext(ScopeFormContext);
  if (!open) {
    throw new Error("useScopeForm must be used within ScopeFormProvider");
  }
  return open;
}

export function OpenScopeButton({
  className,
  children,
  industry,
}: {
  className?: string;
  children: ReactNode;
  industry?: string;
}) {
  const open = useScopeForm();

  return (
    <button
      type="button"
      onClick={() => open(industry ? { industry, step: 2 } : undefined)}
      className={className}
    >
      {children}
    </button>
  );
}

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden
      className="size-[18px] shrink-0"
    >
      <path
        d="M4 10h12M11.5 5.5 16 10l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScopeFormProvider({
  children,
  bookPath = "/custom-software-development/book",
}: {
  children: ReactNode;
  bookPath?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [present, setPresent] = useState(false);
  const [active, setActive] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [stepOn, setStepOn] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [industry, setIndustry] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [role, setRole] = useState("");
  /** Feature ids picked in the industries builder, newest first. */
  const [features, setFeatures] = useState<string[]>([]);
  const [tried, setTried] = useState(false);
  const isIndustries = pathname.startsWith("/industries");
  const isRescue = pathname.startsWith("/vibe-code-rescue");
  /** Short form: role question, optional budget and notes on the details step. */
  const simple = isIndustries || isRescue;
  const totalSteps = isRescue ? 2 : 3;
  const stepKind: StepKind = isIndustries
    ? (["industry", "service", "contact"] as const)[step - 1] ?? "industry"
    : isRescue
      ? (["service", "contact"] as const)[step - 1] ?? "service"
      : (["service", "budget", "contact"] as const)[step - 1] ?? "service";
  const serviceOptions = isIndustries
    ? servicesForIndustry(industry)
    : isRescue
      ? RESCUE_PROBLEM_OPTIONS
      : SCOPE_SERVICE_OPTIONS;
  const builder = isIndustries ? builderFor(industry) : null;
  const pickedFeatures = builder
    ? features.flatMap((id) => builder.features.filter((f) => f.id === id))
    : [];
  const pickProduct = (label: string) => {
    setService(label);
    const defaults = builder?.products.find((p) => p.label === label)?.defaults ?? [];
    setFeatures([...defaults]);
  };
  const toggleFeature = (id: string) => {
    setFeatures((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [id, ...current],
    );
  };
  const serviceStepTitle = isRescue
    ? "What’s broken?"
    : "What do you want to build?";
  const projectFieldLabel = isRescue
    ? "Tell us about the rescue"
    : "Tell us about the project";
  const projectPlaceholder = isRescue
    ? "Repo, stack, what’s failing, and what “done” looks like."
    : "What are you building, who is it for, and what does success look like?";
  const leadSource = isIndustries
    ? "/industries"
    : isRescue
      ? "/vibe-code-rescue"
      : "/custom-software-development";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!pathname.endsWith("/book")) return;
    setOpen(false);
    setActive(false);
    setPresent(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      setPresent(true);
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setActive(true));
      });
      return () => cancelAnimationFrame(frame);
    }

    setActive(false);
    const timer = window.setTimeout(() => setPresent(false), 280);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const openForm: OpenScopeForm = (options) => {
    const opts =
      typeof options === "number"
        ? { step: options }
        : options ?? {};
    const max = pathname.startsWith("/industries") ? 4 : 3;
    const start =
      opts.step && opts.step >= 2 && opts.step <= max ? opts.step : 1;
    setStep(start);
    setStepOn(true);
    setForm(emptyForm);
    setIndustry(normalizeIndustry(opts.industry || ""));
    setService(opts.service?.trim() || "");
    setBudget("");
    setRole("");
    setFeatures([]);
    setTried(false);
    setOpen(true);
  };

  const close = () => setOpen(false);

  const changeStep = (next: Step) => {
    if (next === step) return;
    setStepOn(false);
    window.setTimeout(() => {
      setStep(next);
      setStepOn(true);
    }, 180);
  };

  const back = () => {
    if (step > 1) changeStep((step - 1) as Step);
    else close();
  };

  const update = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const missing = {
    firstName: !form.firstName.trim(),
    lastName: !form.lastName.trim(),
    email: !form.email.trim(),
    phone: !form.phone.trim(),
    // On /industries the notes are optional: the picks already describe the project.
    project: !simple && !form.project.trim(),
  };

  const bookCall = () => {
    setTried(true);
    if (Object.values(missing).some(Boolean)) return;
    writeScopeLeadToStorage({
      ...emptyScopeLead,
      industry: normalizeIndustry(industry),
      service,
      budget,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      company: form.company.trim(),
      project: [
        form.project.trim(),
        isIndustries ? featureSummary(industry, features) : "",
        simple && role ? `Role: ${role}.` : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
      source: leadSource,
      hubspotSyncedAt: undefined,
    });
    setOpen(false);
    setActive(false);
    setPresent(false);
    router.push(bookPath);
  };

  const invalid = (key: keyof typeof missing) =>
    tried && missing[key] ? "border-[#E11D2E] focus:border-[#E11D2E]" : "";

  return (
    <ScopeFormContext.Provider value={openForm}>
      {children}
      {mounted && present
        ? createPortal(
            <div
              className={`fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-md transition-opacity duration-300 ${
                active ? "opacity-100" : "opacity-0"
              }`}
              onClick={close}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="scope-title"
                className={`relative max-h-[92vh] w-full overflow-y-auto rounded-[28px] border border-white bg-white text-left shadow-[0_24px_60px_-24px_rgba(12,16,19,0.28)] transition duration-300 ${
                  isIndustries
                    ? "max-w-[680px] lg:grid lg:max-w-[1180px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
                    : "max-w-[680px] px-6 py-7 sm:px-8 sm:py-8"
                } ${
                  active
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-4 scale-[0.96] opacity-0"
                }`}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className={`absolute top-5 right-5 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#555555]/20 text-[#555555] transition hover:rotate-90 hover:bg-[#F5F7F6] ${
                    isIndustries ? "lg:border-white/25 lg:text-white lg:hover:bg-white/10" : ""
                  }`}
                >
                  <svg viewBox="0 0 20 20" className="size-4" aria-hidden>
                    <path
                      d="M5 5l10 10M15 5 5 15"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>

                <div
                  className={`transition duration-200 ${isIndustries ? "px-6 py-7 sm:px-8 sm:py-8" : ""} ${
                    stepOn ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                >
                  <div className="flex items-baseline gap-3 pr-12">
                    <h2
                      id="scope-title"
                      className="font-heading text-[20px] font-bold tracking-[-0.03em] text-[#0C1013] sm:text-[30px]"
                    >
                      Talk to our Tech Lead.
                    </h2>
                    <span className="shrink-0 text-[14px] font-medium text-[#0C1013] sm:text-[20px]">
                      {step} / {totalSteps}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] text-[#555555] sm:text-[16px]">
                    Free 30 minute meeting dedicated to your project scope.
                  </p>

                  <div className="mt-5 flex gap-3">
                    {Array.from({ length: totalSteps }, (_, index) => index + 1).map((bar) => (
                      <span
                        key={bar}
                        className="h-[5px] flex-1 overflow-hidden rounded-full bg-[#F5F7F6]"
                      >
                        <span
                          className={`block h-full rounded-full bg-[#05FF85] transition-transform duration-500 ${
                            bar <= step ? "translate-x-0" : "-translate-x-full"
                          }`}
                        />
                      </span>
                    ))}
                  </div>

                  {stepKind === "industry" ? (
                    <>
                      <h3 className="font-heading mt-6 text-[15px] font-bold tracking-[-0.01em] text-[#0C1013] sm:text-[18px]">
                        Which industry is this for?
                      </h3>
                      <div className="mt-3 flex flex-col gap-2.5">
                        {INDUSTRIES.map((label, index) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() => {
                              setIndustry(normalizeIndustry(label));
                              setService("");
                              setFeatures([]);
                              changeStep(2);
                            }}
                            style={{ transitionDelay: `${index * 30}ms` }}
                            className="flex min-h-[60px] cursor-pointer items-center justify-between gap-3 rounded-[14px] border border-[#555555]/20 bg-white px-4 py-2.5 text-left text-[#0C1013] transition duration-200 hover:-translate-y-0.5 hover:border-[#0C1013] hover:bg-[#F5F7F6] sm:px-5"
                          >
                            <span>
                              <span className="block text-[15px] font-semibold sm:text-[17px]">{label}</span>
                              <span className="mt-0.5 block text-[13px] text-[#555555]">
                                {INDUSTRY_BUILDER[label].blurb}
                              </span>
                            </span>
                            <ArrowRight />
                          </button>
                        ))}
                      </div>
                    </>
                  ) : stepKind === "service" && builder ? (
                    <>
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#05C46C]/40 bg-[#05FF85]/15 px-4 py-3">
                        <p className="text-[14px] font-medium text-[#0C1013]">
                          Short on time? Skip the questions.
                        </p>
                        <button
                          type="button"
                          onClick={() => changeStep(totalSteps as Step)}
                          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#0C1013] px-4 text-[14px] font-semibold text-white transition hover:bg-[#05FF85] hover:text-[#0C1013]"
                        >
                          Just book my call
                          <ArrowRight />
                        </button>
                      </div>
                      <p className="mt-5 text-[12px] font-semibold tracking-[0.14em] text-[#049B56] uppercase">
                        {industry}
                      </p>
                      <h3 className="font-heading mt-1 text-[16px] font-bold tracking-[-0.01em] text-[#0C1013] sm:text-[19px]">
                        1. What are you building?
                      </h3>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {builder.products.map((product) => {
                          const selected = service === product.label;
                          return (
                            <button
                              key={product.label}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => pickProduct(product.label)}
                              className={`flex cursor-pointer items-start gap-3 rounded-[14px] border px-4 py-3 text-left transition duration-200 ${
                                selected
                                  ? "border-[#0C1013] bg-[#E7FFF3] shadow-[0_0_0_3px_rgba(5,255,133,0.35)]"
                                  : "border-[#555555]/20 bg-white hover:border-[#0C1013] hover:bg-[#F5F7F6]"
                              }`}
                            >
                              <span
                                className={`mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full border ${
                                  selected ? "border-[#0C1013] bg-[#0C1013]" : "border-[#555555]/40 bg-white"
                                }`}
                              >
                                {selected ? <span className="size-2 rounded-full bg-[#05FF85]" /> : null}
                              </span>
                              <span>
                                <span className="block text-[14px] leading-snug font-semibold text-[#0C1013] sm:text-[15px]">
                                  {product.label}
                                </span>
                                <span className="mt-1 block text-[12.5px] leading-snug text-[#555555]">
                                  {product.hint}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {service ? (
                        <>
                          <h3 className="font-heading mt-6 text-[16px] font-bold tracking-[-0.01em] text-[#0C1013] sm:text-[19px]">
                            2. Which features should it have?
                          </h3>
                          <p className="mt-1 text-[13px] text-[#555555]">
                            We picked the usual ones. Tap to add or remove. Nothing here is final.
                          </p>
                          <div className="mt-3 lg:hidden">
                            <div className="rounded-[18px] bg-[#0C1013] px-4 pt-4 pb-7">
                              <ProductPreview
                                appName={builder.appName}
                                features={pickedFeatures}
                                emptyText="Pick a feature to see it here."
                              />
                            </div>
                          </div>
                          <div className="mt-3 grid grid-cols-2 gap-2">
                            {builder.features.map((feature) => {
                              const on = features.includes(feature.id);
                              return (
                                <button
                                  key={feature.id}
                                  type="button"
                                  aria-pressed={on}
                                  onClick={() => toggleFeature(feature.id)}
                                  className={`flex cursor-pointer items-center gap-2.5 rounded-[12px] border px-3 py-2 text-left transition duration-200 ${
                                    on
                                      ? "border-[#0C1013] bg-[#E7FFF3] text-[#0C1013]"
                                      : "border-[#555555]/20 bg-white text-[#0C1013] hover:border-[#0C1013]"
                                  }`}
                                >
                                  <span
                                    className={`flex size-[18px] shrink-0 items-center justify-center rounded-[5px] ${
                                      on ? "bg-[#05FF85] text-[#0C1013]" : "border border-[#555555]/40"
                                    }`}
                                  >
                                    {on ? (
                                      <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                                        <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                      </svg>
                                    ) : null}
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block truncate text-[13px] font-semibold sm:text-[14px]">
                                      {feature.label}
                                    </span>
                                    <span className="hidden truncate text-[12px] text-[#555555] sm:block">
                                      {feature.hint}
                                    </span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </>
                      ) : null}

                      <div className="mt-6 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={back}
                          className="cursor-pointer rounded-[10px] border border-[#555555]/20 bg-white px-5 py-3 text-[15px] font-medium text-[#0C1013] transition hover:border-[#0C1013] hover:bg-[#F5F7F6]"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          disabled={!service}
                          onClick={() => changeStep((step + 1) as Step)}
                          className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-[#0C1013] text-[14px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#0C1013] disabled:hover:text-white sm:h-[52px] sm:text-[16px]"
                        >
                          {service ? "Continue" : "Pick what you are building"}
                          <ArrowRight />
                        </button>
                      </div>
                    </>
                  ) : stepKind === "service" ? (
                    <>
                      <h3 className="font-heading mt-6 text-[15px] font-bold tracking-[-0.01em] text-[#0C1013] sm:text-[18px]">
                        {serviceStepTitle}
                      </h3>
                      {industry ? (
                        <p className="mt-1.5 text-[13px] text-[#555555]">
                          Industry: {industry}
                        </p>
                      ) : null}
                      <div className="mt-3 flex flex-col gap-2.5">
                        {serviceOptions.map((label, index) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() => {
                              setService(label);
                              changeStep((step + 1) as Step);
                            }}
                            style={{ transitionDelay: `${index * 30}ms` }}
                            className="flex h-11 cursor-pointer items-center justify-between gap-3 rounded-[10px] border border-[#555555]/20 bg-white px-4 text-left text-[14px] font-medium text-[#0C1013] transition duration-200 hover:-translate-y-0.5 hover:border-[#0C1013] hover:bg-[#F5F7F6] sm:h-12 sm:px-5 sm:text-[17px]"
                          >
                            <span>{label}</span>
                            <ArrowRight />
                          </button>
                        ))}
                      </div>
                      {isIndustries ? (
                        <button
                          type="button"
                          onClick={back}
                          className="mt-6 cursor-pointer rounded-[10px] border border-[#555555]/20 bg-white px-5 py-2.5 text-[15px] font-medium text-[#0C1013] transition hover:border-[#0C1013] hover:bg-[#F5F7F6]"
                        >
                          Back
                        </button>
                      ) : null}
                    </>
                  ) : stepKind === "budget" ? (
                    <>
                      <h3 className="font-heading mt-6 text-[15px] font-bold tracking-[-0.01em] text-[#0C1013] sm:text-[18px]">
                        What is your budget?
                      </h3>
                      <div className="mt-3 flex flex-col gap-2.5">
                        {SCOPE_BUDGET_OPTIONS.map((label, index) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() => {
                              setBudget(label);
                              changeStep((step + 1) as Step);
                            }}
                            style={{ transitionDelay: `${index * 30}ms` }}
                            className="flex h-11 cursor-pointer items-center justify-between gap-3 rounded-[10px] border border-[#555555]/20 bg-white px-4 text-left text-[14px] font-medium text-[#0C1013] transition duration-200 hover:-translate-y-0.5 hover:border-[#0C1013] hover:bg-[#F5F7F6] sm:h-12 sm:px-5 sm:text-[17px]"
                          >
                            <span>{label}</span>
                            <ArrowRight />
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={back}
                        className="mt-6 cursor-pointer rounded-[10px] border border-[#555555]/20 bg-white px-5 py-2.5 text-[15px] font-medium text-[#0C1013] transition hover:border-[#0C1013] hover:bg-[#F5F7F6]"
                      >
                        Back
                      </button>
                    </>
                  ) : (
                    <form
                      className="mt-6"
                      onSubmit={(event) => {
                        event.preventDefault();
                        bookCall();
                      }}
                    >
                      {industry ? (
                        <p className="mb-4 text-[13px] text-[#555555]">
                          Industry: <span className="font-semibold text-[#0C1013]">{industry}</span>
                          {isIndustries && service ? (
                            <>
                              {" · "}
                              <span className="font-semibold text-[#0C1013]">{service}</span>
                            </>
                          ) : null}
                          {pickedFeatures.length ? (
                            <span className="mt-1 block">
                              Features: {pickedFeatures.map((f) => f.label).join(", ")}
                            </span>
                          ) : null}
                        </p>
                      ) : null}
                      {simple ? (
                        <fieldset className="mb-4">
                          <legend className="text-[13px] font-medium text-[#0C1013] sm:text-[15px]">
                            Who decides on this project?
                          </legend>
                          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {ROLE_OPTIONS.map((option) => (
                              <button
                                key={option}
                                type="button"
                                aria-pressed={role === option}
                                onClick={() => setRole(option)}
                                className={`cursor-pointer rounded-[12px] border px-3.5 py-2.5 text-left text-[14px] font-medium text-[#0C1013] transition ${
                                  role === option
                                    ? "border-[#05C46C] bg-[#05FF85]/15"
                                    : "border-[#0C1013]/15 bg-white hover:border-[#0C1013]"
                                }`}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        </fieldset>
                      ) : null}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <label className="block text-[13px] font-medium text-[#0C1013] sm:text-[15px]">
                          First name
                          <input
                            value={form.firstName}
                            onChange={(event) =>
                              update("firstName", event.target.value)
                            }
                            placeholder="Alex"
                            autoComplete="given-name"
                            className={`${fieldClass} mt-2 ${invalid("firstName")}`}
                          />
                        </label>
                        <label className="block text-[13px] font-medium text-[#0C1013] sm:text-[15px]">
                          Last name
                          <input
                            value={form.lastName}
                            onChange={(event) =>
                              update("lastName", event.target.value)
                            }
                            placeholder="Rivera"
                            autoComplete="family-name"
                            className={`${fieldClass} mt-2 ${invalid("lastName")}`}
                          />
                        </label>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-4">
                        <label className="block text-[13px] font-medium text-[#0C1013] sm:text-[15px]">
                          Work email
                          <input
                            type="email"
                            value={form.email}
                            onChange={(event) =>
                              update("email", event.target.value)
                            }
                            placeholder="alex@company.com"
                            autoComplete="email"
                            className={`${fieldClass} mt-2 ${invalid("email")}`}
                          />
                        </label>

                        <label className="block text-[13px] font-medium text-[#0C1013] sm:text-[15px]">
                          Phone number
                          <input
                            type="tel"
                            value={form.phone}
                            onChange={(event) =>
                              update("phone", event.target.value)
                            }
                            placeholder="+1 555 000 0000"
                            autoComplete="tel"
                            className={`${fieldClass} mt-2 ${invalid("phone")}`}
                          />
                        </label>
                      </div>

                      {simple ? (
                        <label className="mt-4 block text-[13px] font-medium text-[#0C1013] sm:text-[15px]">
                          Budget{" "}
                          <span className="font-normal text-[#555555]">optional</span>
                          <select
                            value={budget}
                            onChange={(event) => setBudget(event.target.value)}
                            className={`${fieldClass} mt-2`}
                          >
                            <option value="">Not sure yet</option>
                            {SCOPE_BUDGET_OPTIONS.map((label) => (
                              <option key={label} value={label}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </label>
                      ) : (
                      <label className="mt-4 block text-[13px] font-medium text-[#0C1013] sm:text-[15px]">
                        Company name{" "}
                        <span className="font-normal text-[#555555]">
                          optional
                        </span>
                        <input
                          value={form.company}
                          onChange={(event) =>
                            update("company", event.target.value)
                          }
                          placeholder="Acme Inc"
                          autoComplete="organization"
                          className={`${fieldClass} mt-2`}
                        />
                      </label>
                      )}

                      <label className="mt-4 block text-[13px] font-medium text-[#0C1013] sm:text-[15px]">
                        {simple ? (
                          <>
                            Anything we should know?{" "}
                            <span className="font-normal text-[#555555]">optional</span>
                          </>
                        ) : (
                          projectFieldLabel
                        )}
                        <textarea
                          value={form.project}
                          onChange={(event) =>
                            update("project", event.target.value)
                          }
                          placeholder={projectPlaceholder}
                          rows={simple ? 2 : 4}
                          className={`${fieldClass} mt-2 h-auto resize-y py-3 ${simple ? "min-h-[72px]" : "min-h-[120px]"} ${invalid("project")}`}
                        />
                      </label>

                      <div className="mt-5 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={back}
                          className="cursor-pointer rounded-[10px] border border-[#555555]/20 bg-white px-5 py-3 text-[15px] font-medium text-[#0C1013] transition hover:border-[#0C1013] hover:bg-[#F5F7F6]"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-[#0C1013] text-[14px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013] sm:h-[52px] sm:text-[16px]"
                        >
                          Book my call
                          <ArrowRight />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
                {isIndustries ? (
                  <aside className="hidden rounded-r-[26px] bg-[#0C1013] lg:block">
                    <div className="sticky top-0 flex min-h-[min(34rem,92vh)] flex-col justify-center px-8 py-10">
                    <p className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.16em] text-[#05FF85] uppercase">
                      <span className="size-1.5 rounded-full bg-[#05FF85]" />
                      Live preview
                    </p>
                    <h3 className="font-heading mt-2 pr-10 text-[24px] leading-tight font-bold tracking-[-0.02em] text-white">
                      {service && service !== "Something else"
                        ? service
                        : industry && industry !== "Something Else"
                          ? industry
                          : "Your product"}
                    </h3>
                    <p className="mt-2 max-w-[30rem] text-[14px] leading-relaxed text-white/60">
                      A sketch of what we will scope on the call. It updates as you pick.
                    </p>
                    <div className="mt-8 pb-6">
                      <ProductPreview
                        appName={builder?.appName ?? "Your product"}
                        features={pickedFeatures}
                        emptyText={
                          builder
                            ? "Pick what you are building to see it take shape."
                            : "Pick an industry to see your product take shape."
                        }
                      />
                    </div>
                    <p className="mt-4 text-[13px] text-white/55">
                      {pickedFeatures.length
                        ? `${pickedFeatures.length} feature${pickedFeatures.length === 1 ? "" : "s"} in your sketch`
                        : "No features picked yet"}
                    </p>
                    </div>
                  </aside>
                ) : null}
              </div>
            </div>,
            document.querySelector(".csd-root") ?? document.body,
          )
        : null}
    </ScopeFormContext.Provider>
  );
}
