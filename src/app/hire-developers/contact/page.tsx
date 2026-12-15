"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useHireLead } from "@/components/custom-software/hire-lead-provider";

const fieldClass =
  "mt-2 h-12 w-full max-w-md rounded-[14px] border border-[#555555]/20 bg-white px-4 text-[16px] text-[#0C1013] outline-none transition placeholder:text-[#B7BCB9] focus:border-[#05FF85] focus:shadow-[0_0_0_3px_rgba(5,255,133,0.35)]";

export default function HireContactPage() {
  const router = useRouter();
  const { lead, updateLead } = useHireLead();
  const [company, setCompany] = useState(lead.company);
  const [phone, setPhone] = useState(lead.phone);
  const [tried, setTried] = useState(false);

  useEffect(() => {
    setCompany(lead.company);
    setPhone(lead.phone);
  }, [lead.company, lead.phone]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTried(true);
    if (!company.trim() || !phone.trim()) return;
    updateLead({ company: company.trim(), phone: phone.trim() });
    router.push("/hire-developers/team");
  }

  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#0C1013] lg:flex-row">
      <div className="flex flex-1 flex-col px-6 py-6 sm:px-10 sm:py-8 lg:px-14 lg:py-10">
        <Link href="/hire-developers" aria-label="Back to hire developers">
          <Image
            src="/custom-software/logo-mark.png"
            alt="rankorbit.dev"
            width={3580}
            height={420}
            priority
            className="h-7 w-auto sm:h-8"
          />
        </Link>

        <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center py-10 lg:mx-0 lg:max-w-none lg:py-0">
          <h1 className="font-heading text-[32px] leading-none font-black tracking-[-0.03em] sm:text-[40px]">
            Contact Information
          </h1>

          <form onSubmit={onSubmit} className="mt-10 max-w-md">
            <label className="block text-[14px] font-medium text-[#0C1013] sm:text-[15px]">
              Company Name
              <input
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                placeholder="Company name"
                autoComplete="organization"
                className={`${fieldClass} ${tried && !company.trim() ? "border-red-400" : ""}`}
              />
            </label>

            <label className="mt-5 block text-[14px] font-medium text-[#0C1013] sm:text-[15px]">
              Phone Number
              <input
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Phone number"
                autoComplete="tel"
                className={`${fieldClass} ${tried && !phone.trim() ? "border-red-400" : ""}`}
              />
            </label>

            <button
              type="submit"
              className="mt-8 inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-[#0C1013] px-7 text-[15px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013] sm:h-[52px] sm:text-[16px]"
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
        </div>

        <p className="mt-auto text-[12px] text-[#555555]">
          Your details stay private. We only use them to reach you about your
          project.
        </p>
      </div>

      <aside className="flex flex-1 items-center justify-center bg-[#F0F2F1] px-6 py-10 sm:px-10 lg:max-w-[42%] lg:px-12">
        <blockquote className="w-full max-w-md rounded-[24px] bg-white p-7 shadow-[0_16px_40px_-24px_rgba(12,16,19,0.28)] sm:p-8">
          <span
            aria-hidden
            className="font-heading block text-[48px] leading-none font-black text-[#05FF85]"
          >
            “
          </span>
          <p className="mt-2 text-[18px] leading-[1.55] font-medium text-[#0C1013] sm:text-[20px]">
            Working with this team on ALTR House has been one of the best
            decisions we&apos;ve made. They approached the project with care,
            ownership, and attention to detail.
          </p>
          <footer className="mt-7 flex items-center gap-3">
            <Image
              src="/custom-software/avatars/avatar-1.jpg"
              alt="Rickey Jasper"
              width={48}
              height={48}
              className="size-12 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold text-[#0C1013] sm:text-[16px]">
                Rickey Jasper
              </p>
              <p className="text-[14px] text-[#555555]">Co-Founder, ALTR House</p>
            </div>
            <Image
              src="/custom-software/altr-house-logo.png"
              alt="ALTR House"
              width={80}
              height={32}
              className="ml-auto h-7 w-auto object-contain"
            />
          </footer>
        </blockquote>
      </aside>
    </div>
  );
}
