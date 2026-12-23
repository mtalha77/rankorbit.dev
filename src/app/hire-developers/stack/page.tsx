"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { useHireLead } from "@/components/custom-software/hire-lead-provider";

type Tech = {
  name: string;
  logo?: string;
};

type TechWithLogo = {
  name: string;
  logo: string;
};

const popularTechnologies: TechWithLogo[] = [
  { name: "JavaScript", logo: "/custom-software/tech/javascript.svg" },
  { name: "TypeScript", logo: "/custom-software/tech/typescript.svg" },
  { name: "React", logo: "/custom-software/tech/react.svg" },
  { name: "Next.js", logo: "/custom-software/tech/nextjs.svg" },
  { name: "Node.js", logo: "/custom-software/tech/nodejs.svg" },
  { name: "Python", logo: "/custom-software/tech/python.svg" },
  { name: "FastAPI", logo: "/custom-software/tech/fastapi.svg" },
  { name: "Django", logo: "/custom-software/tech/django.svg" },
  { name: "Java", logo: "/custom-software/tech/java.svg" },
  { name: "C#", logo: "/custom-software/tech/csharp.svg" },
  { name: "Go", logo: "/custom-software/tech/go.svg" },
  { name: "PostgreSQL", logo: "/custom-software/tech/postgresql.svg" },
  { name: "MongoDB", logo: "/custom-software/tech/mongodb.svg" },
  { name: "Redis", logo: "/custom-software/tech/redis.svg" },
  { name: "AWS", logo: "/custom-software/tech/aws.svg" },
  { name: "Azure", logo: "/custom-software/tech/azure.svg" },
  { name: "Docker", logo: "/custom-software/tech/docker.svg" },
  { name: "React Native", logo: "/custom-software/tech/react.svg" },
  { name: "NestJS", logo: "/custom-software/tech/nestjs.svg" },
  { name: "GraphQL", logo: "/custom-software/tech/graphql.svg" },
  { name: "Supabase", logo: "/custom-software/tech/supabase.svg" },
  { name: "Tailwind CSS", logo: "/custom-software/tech/tailwindcss.svg" },
  { name: "Firebase", logo: "/custom-software/tech/firebase.svg" },
];

const suggestionCatalog: Tech[] = [
  ...popularTechnologies,
  { name: "Angular", logo: "/custom-software/tech/angular.svg" },
  { name: "HTML5", logo: "/custom-software/tech/html5.svg" },
  { name: "Flask", logo: "/custom-software/tech/flask.svg" },
  { name: "Vue.js" },
  { name: "Svelte" },
  { name: "Nuxt.js" },
  { name: "Express" },
  { name: "Spring Boot" },
  { name: "Laravel" },
  { name: "Ruby on Rails" },
  { name: "PHP" },
  { name: "Swift" },
  { name: "Kotlin" },
  { name: "Flutter" },
  { name: "Terraform" },
  { name: "GCP" },
  { name: "Elasticsearch" },
  { name: "RabbitMQ" },
  { name: "Kafka" },
  { name: "Snowflake" },
  { name: "BigQuery" },
  { name: "Figma" },
  { name: ".NET" },
  { name: "Rust" },
  { name: "Scala" },
];

const sidebarTechnologies: TechWithLogo[] = [
  { name: "Python", logo: "/custom-software/tech/python.svg" },
  { name: "React", logo: "/custom-software/tech/react.svg" },
  { name: "TypeScript", logo: "/custom-software/tech/typescript.svg" },
  { name: "Angular", logo: "/custom-software/tech/angular.svg" },
  { name: "Java", logo: "/custom-software/tech/java.svg" },
  { name: "Node.js", logo: "/custom-software/tech/nodejs.svg" },
  { name: "Firebase", logo: "/custom-software/tech/firebase.svg" },
  { name: "JavaScript", logo: "/custom-software/tech/javascript.svg" },
  { name: "HTML5", logo: "/custom-software/tech/html5.svg" },
  { name: "FastAPI", logo: "/custom-software/tech/fastapi.svg" },
  { name: "Next.js", logo: "/custom-software/tech/nextjs.svg" },
  { name: "AWS", logo: "/custom-software/tech/aws.svg" },
  { name: "Docker", logo: "/custom-software/tech/docker.svg" },
  { name: "PostgreSQL", logo: "/custom-software/tech/postgresql.svg" },
];

function PlusIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-3.5 shrink-0">
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-3.5 shrink-0">
      <path
        d="M3.5 8.5 6.5 11.5 12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className="size-4 shrink-0 text-[#555555]">
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13.5 13.5 17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function TechLogo({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      className={className}
      loading="lazy"
    />
  );
}

export default function HireStackPage() {
  const router = useRouter();
  const { lead, updateLead } = useHireLead();
  const [selected, setSelected] = useState<string[]>(lead.technologies);
  const [query, setQuery] = useState("");
  const [openSuggestions, setOpenSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelected(lead.technologies);
  }, [lead.technologies]);

  const selectedSet = useMemo(
    () => new Set(selected.map((item) => item.toLowerCase())),
    [selected],
  );
  const logoByName = useMemo(() => {
    const map = new Map<string, string>();
    for (const tech of suggestionCatalog) {
      if (tech.logo) map.set(tech.name.toLowerCase(), tech.logo);
    }
    return map;
  }, []);

  const normalizedQuery = query.trim();
  const suggestions = useMemo(() => {
    if (!normalizedQuery) return [];
    const q = normalizedQuery.toLowerCase();
    return suggestionCatalog
      .filter((tech) => tech.name.toLowerCase().includes(q))
      .filter((tech) => !selectedSet.has(tech.name.toLowerCase()))
      .slice(0, 8);
  }, [normalizedQuery, selectedSet]);

  const exactMatch = useMemo(
    () =>
      suggestionCatalog.find(
        (tech) => tech.name.toLowerCase() === normalizedQuery.toLowerCase(),
      ),
    [normalizedQuery],
  );

  const canAddCustom =
    normalizedQuery.length > 0 &&
    !exactMatch &&
    !selectedSet.has(normalizedQuery.toLowerCase());

  const dropdownItems = useMemo(() => {
    const items: Array<{ kind: "tech" | "custom"; name: string; logo?: string }> =
      suggestions.map((tech) => ({
        kind: "tech" as const,
        name: tech.name,
        logo: tech.logo,
      }));
    if (canAddCustom) {
      items.push({ kind: "custom", name: normalizedQuery });
    }
    return items;
  }, [suggestions, canAddCustom, normalizedQuery]);

  useEffect(() => {
    setActiveIndex(0);
  }, [normalizedQuery]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!searchWrapRef.current?.contains(event.target as Node)) {
        setOpenSuggestions(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  function addTech(name: string) {
    const value = name.trim();
    if (!value) return;
    const known = suggestionCatalog.find(
      (tech) => tech.name.toLowerCase() === value.toLowerCase(),
    );
    const nextName = known?.name ?? value;
    setSelected((current) =>
      current.some((item) => item.toLowerCase() === nextName.toLowerCase())
        ? current
        : [...current, nextName],
    );
    setQuery("");
    setOpenSuggestions(false);
    setActiveIndex(0);
  }

  function toggle(tech: string) {
    setSelected((current) =>
      current.includes(tech)
        ? current.filter((item) => item !== tech)
        : [...current, tech],
    );
  }

  function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      if (!dropdownItems.length) return;
      event.preventDefault();
      setOpenSuggestions(true);
      setActiveIndex((index) => (index + 1) % dropdownItems.length);
      return;
    }
    if (event.key === "ArrowUp") {
      if (!dropdownItems.length) return;
      event.preventDefault();
      setOpenSuggestions(true);
      setActiveIndex(
        (index) => (index - 1 + dropdownItems.length) % dropdownItems.length,
      );
      return;
    }
    if (event.key === "Escape") {
      setOpenSuggestions(false);
      return;
    }
    if (event.key !== "Enter") return;
    event.preventDefault();
    if (openSuggestions && dropdownItems[activeIndex]) {
      addTech(dropdownItems[activeIndex].name);
      return;
    }
    if (normalizedQuery) addTech(normalizedQuery);
  }

  function goNext(event?: FormEvent) {
    event?.preventDefault();
    updateLead({ technologies: selected });
    router.push("/hire-developers/book");
  }

  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#0C1013] lg:flex-row">
      <div className="flex flex-1 flex-col px-6 py-6 sm:px-10 sm:py-8 lg:px-14 lg:py-10">
        <Link href="/hire-developers/team" aria-label="Back to team size">
          <Image
            src="/custom-software/logo-mark.png"
            alt="rankorbit.dev"
            width={3580}
            height={420}
            priority
            className="h-7 w-auto sm:h-8"
          />
        </Link>

        <form
          onSubmit={goNext}
          className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center py-10 lg:mx-0 lg:max-w-none lg:py-0"
        >
          <h1 className="font-heading text-[26px] leading-[1.15] font-black tracking-[-0.03em] sm:text-[34px]">
            What are your technology or stack requirements?{" "}
            <span className="text-[18px] font-semibold tracking-normal text-[#555555] sm:text-[22px]">
              (optional)
            </span>
          </h1>

          <div className="mt-8">
            <p className="text-[14px] font-medium text-[#555555]">Popular technologies</p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {popularTechnologies.map((tech) => {
                const isSelected = selectedSet.has(tech.name.toLowerCase());
                return (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() => toggle(tech.name)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-[14px] font-medium transition sm:text-[15px] ${
                      isSelected
                        ? "border-[#555555]/25 bg-[#F5F7F6] text-[#555555]"
                        : "border-[#0C1013]/20 bg-white text-[#0C1013] hover:border-[#0C1013]"
                    }`}
                  >
                    <TechLogo
                      src={tech.logo}
                      alt=""
                      className="size-4 opacity-80"
                    />
                    {tech.name}
                    {isSelected ? <CheckIcon /> : <PlusIcon />}
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={searchWrapRef} className="relative mt-6 max-w-xl">
            <label className="relative block">
              <span className="sr-only">Add a technology</span>
              <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2">
                <SearchIcon />
              </span>
              <input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setOpenSuggestions(true);
                }}
                onFocus={() => setOpenSuggestions(true)}
                onKeyDown={onSearchKeyDown}
                placeholder="Search or add a technology"
                autoComplete="off"
                role="combobox"
                aria-expanded={openSuggestions && dropdownItems.length > 0}
                aria-controls="tech-suggestions"
                aria-autocomplete="list"
                className="h-12 w-full rounded-[14px] border border-[#555555]/20 bg-white pr-4 pl-11 text-[15px] text-[#0C1013] outline-none transition placeholder:text-[#B7BCB9] focus:border-[#05FF85] focus:shadow-[0_0_0_3px_rgba(5,255,133,0.35)]"
              />
            </label>

            {openSuggestions && dropdownItems.length > 0 ? (
              <ul
                id="tech-suggestions"
                role="listbox"
                className="absolute z-20 mt-2 max-h-64 w-full overflow-y-auto rounded-[14px] border border-[#555555]/15 bg-white py-1.5 shadow-[0_16px_40px_-24px_rgba(12,16,19,0.35)]"
              >
                {dropdownItems.map((item, index) => (
                  <li key={`${item.kind}-${item.name}`} role="option" aria-selected={index === activeIndex}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => addTech(item.name)}
                      className={`flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-[14px] transition ${
                        index === activeIndex
                          ? "bg-[#F4FBF7] text-[#0C1013]"
                          : "text-[#0C1013] hover:bg-[#F5F7F6]"
                      }`}
                    >
                      {item.logo ? (
                        <TechLogo src={item.logo} alt="" className="size-4 opacity-80" />
                      ) : (
                        <span className="flex size-4 items-center justify-center rounded-full bg-[#05FF85]/25 text-[10px] font-bold text-[#0C1013]">
                          +
                        </span>
                      )}
                      <span className="min-w-0 flex-1 truncate font-medium">
                        {item.kind === "custom" ? (
                          <>
                            Add “{item.name}”
                            <span className="ml-2 font-normal text-[#555555]">
                              custom
                            </span>
                          </>
                        ) : (
                          item.name
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="mt-8 max-w-xl">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[14px] font-medium text-[#555555]">Selected technologies</p>
              {selected.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setSelected([])}
                  className="cursor-pointer text-[14px] font-semibold text-[#0C1013] transition hover:text-[#05FF85]"
                >
                  Clear all
                </button>
              ) : null}
            </div>

            {selected.length === 0 ? (
              <p className="mt-3 text-[14px] leading-[1.5] text-[#555555]/80">
                No technologies selected yet. Once you select them, they’ll show
                up here.
              </p>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2.5">
                {selected.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => toggle(tech)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#05FF85] bg-white px-3.5 py-2 text-[14px] font-medium text-[#0C1013] transition hover:bg-[#F4FBF7] sm:text-[15px]"
                  >
                    {logoByName.get(tech.toLowerCase()) ? (
                      <TechLogo
                        src={logoByName.get(tech.toLowerCase())!}
                        alt=""
                        className="size-4"
                      />
                    ) : null}
                    {tech}
                    <CheckIcon />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button
              type="submit"
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-[#0C1013] px-7 text-[15px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013] sm:h-[52px] sm:text-[16px]"
            >
              Next
              <svg viewBox="0 0 20 20" fill="none" aria-hidden className="size-[18px]">
                <path
                  d="M4 10h12M11.5 5.5 16 10l-4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => goNext()}
              className="cursor-pointer text-[15px] font-semibold text-[#0C1013] transition hover:text-[#05FF85] sm:text-[16px]"
            >
              Skip
            </button>
          </div>
        </form>

        <p className="mt-auto text-[12px] text-[#555555]">
          Your details stay private. We only use them to reach you about your
          project.
        </p>
      </div>

      <aside className="relative flex flex-1 flex-col overflow-hidden bg-[#F0F2F1] px-6 py-10 sm:px-10 lg:max-w-[42%] lg:px-12">
        <h2 className="font-heading text-center text-[22px] leading-[1.2] font-black tracking-[-0.03em] text-[#0C1013] sm:text-[26px]">
          Stacks we ship with regularly
        </h2>

        <div className="relative mx-auto mt-8 w-full max-w-sm flex-1">
          <div className="grid grid-cols-2 gap-x-8 gap-y-7">
            {sidebarTechnologies.map((tech) => (
              <div
                key={tech.name}
                className="flex flex-col items-center justify-center gap-2.5 px-1 py-1"
              >
                <TechLogo
                  src={tech.logo}
                  alt=""
                  className="h-9 w-auto max-w-[96px] object-contain opacity-70 sm:h-10"
                />
                <span className="text-center text-[13px] font-semibold tracking-[-0.01em] text-[#0C1013]/75 sm:text-[14px]">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F0F2F1] to-transparent"
          />
        </div>
      </aside>
    </div>
  );
}
