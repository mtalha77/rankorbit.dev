"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useHireLead } from "@/components/custom-software/hire-lead-provider";

const headcountOptions = [
  "1",
  "2-5",
  "6-10",
  "11-20",
  "More than 20",
  "I don't know",
];

const durationOptions = [
  "3 months or less",
  "3-12 months",
  "Ongoing",
  "I don't know",
];

const budgetOptions = [
  "Under $10k",
  "$10k to $50k",
  "$50k to $200k",
  "More than $200k",
];

const developers = [
  {
    role: "Senior Full-Stack Developer",
    focus: "Product & platforms",
    avatar: "/custom-software/avatars/avatar-2.jpg",
    shipped: "ALTR House",
  },
  {
    role: "Product Designer",
    focus: "Brand & interface",
    avatar: "/custom-software/avatars/avatar-3.jpg",
    shipped: "Raale",
  },
  {
    role: "Engineering Lead",
    focus: "Architecture & delivery",
    avatar: "/custom-software/avatars/avatar-4.jpg",
    shipped: "Quatta",
  },
  {
    role: "Mobile Engineer",
    focus: "iOS & Android",
    avatar: "/custom-software/avatars/avatar-5.jpg",
    shipped: "Maverick Motors",
  },
  {
    role: "Platform & DevOps",
    focus: "Cloud & reliability",
    avatar: "/custom-software/avatars/avatar-6.jpg",
    shipped: "Village Rithm",
  },
];

function OptionPill({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`cursor-pointer rounded-full px-4 py-2.5 text-[14px] font-medium transition sm:text-[15px] ${
        selected
          ? "bg-white text-[#0C1013] ring-2 ring-[#05FF85] ring-offset-1"
          : "bg-[#F5F7F6] text-[#555555] hover:bg-[#EEF1EF] hover:text-[#0C1013]"
      }`}
    >
      {label}
    </button>
  );
}

export default function HireTeamPage() {
  const router = useRouter();
  const { lead, updateLead } = useHireLead();
  const [headcount, setHeadcount] = useState(lead.headcount || "6-10");
  const [duration, setDuration] = useState(lead.duration || "3 months or less");
  const [budget, setBudget] = useState(lead.budget || "Under $10k");
  const [tried, setTried] = useState(false);

  useEffect(() => {
    if (lead.headcount) setHeadcount(lead.headcount);
    if (lead.duration) setDuration(lead.duration);
    if (lead.budget) setBudget(lead.budget);
  }, [lead.headcount, lead.duration, lead.budget]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTried(true);
    if (!headcount || !duration || !budget) return;
    updateLead({ headcount, duration, budget });
    router.push("/hire-developers/stack");
  }

  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#0C1013] lg:flex-row">
      <div className="flex flex-1 flex-col px-6 py-6 sm:px-10 sm:py-8 lg:px-14 lg:py-10">
        <Link href="/hire-developers/contact" aria-label="Back to contact information">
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
          onSubmit={onSubmit}
          className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center py-10 lg:mx-0 lg:max-w-none lg:py-0"
        >
          <div>
            <h1 className="font-heading text-[26px] leading-[1.15] font-black tracking-[-0.03em] sm:text-[34px]">
              How many tech professionals do you need?
            </h1>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {headcountOptions.map((option) => (
                <OptionPill
                  key={option}
                  label={option}
                  selected={headcount === option}
                  onSelect={() => setHeadcount(option)}
                />
              ))}
            </div>
            {tried && !headcount ? (
              <p className="mt-2 text-[13px] text-red-500">Pick an option to continue.</p>
            ) : null}
          </div>

          <div className="mt-10">
            <h2 className="font-heading text-[26px] leading-[1.15] font-black tracking-[-0.03em] sm:text-[34px]">
              How long will you need these engineers?
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {durationOptions.map((option) => (
                <OptionPill
                  key={option}
                  label={option}
                  selected={duration === option}
                  onSelect={() => setDuration(option)}
                />
              ))}
            </div>
            {tried && !duration ? (
              <p className="mt-2 text-[13px] text-red-500">Pick an option to continue.</p>
            ) : null}
          </div>

          <div className="mt-10">
            <h2 className="font-heading text-[26px] leading-[1.15] font-black tracking-[-0.03em] sm:text-[34px]">
              What’s your estimated monthly budget?
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {budgetOptions.map((option) => (
                <OptionPill
                  key={option}
                  label={option}
                  selected={budget === option}
                  onSelect={() => setBudget(option)}
                />
              ))}
            </div>
            {tried && !budget ? (
              <p className="mt-2 text-[13px] text-red-500">Pick an option to continue.</p>
            ) : null}
          </div>

          <button
            type="submit"
            className="mt-10 inline-flex h-12 w-fit cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-[#0C1013] px-7 text-[15px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013] sm:h-[52px] sm:text-[16px]"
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
        </form>

        <p className="mt-auto text-[12px] text-[#555555]">
          Your details stay private. We only use them to reach you about your
          project.
        </p>
      </div>

      <aside className="flex flex-1 flex-col justify-center bg-[#F0F2F1] px-6 py-10 sm:px-10 lg:max-w-[42%] lg:px-12">
        <h2 className="font-heading text-center text-[22px] leading-[1.2] font-black tracking-[-0.03em] text-[#0C1013] sm:text-[26px]">
          Senior specialists. Ready to deliver.
        </h2>

        <ul className="mx-auto mt-8 flex w-full max-w-md flex-col gap-5">
          {developers.map((person) => (
            <li
              key={person.role}
              className="flex items-center gap-4 px-1 py-2"
            >
              <Image
                src={person.avatar}
                alt="" aria-hidden
                width={88}
                height={88}
                className="size-[76px] shrink-0 rounded-full object-cover sm:size-[88px]"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[18px] leading-[1.25] font-semibold tracking-[-0.02em] text-[#0C1013] sm:text-[20px]">
                  {person.role}
                </p>
                <p className="mt-1 text-[15px] leading-[1.3] text-[#555555] sm:text-[16px]">
                  {person.focus}
                </p>
                <p className="mt-1.5 text-[13px] text-[#555555] sm:text-[14px]">
                  Shipped with{" "}
                  <span className="font-semibold text-[#0C1013]">
                    {person.shipped}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
