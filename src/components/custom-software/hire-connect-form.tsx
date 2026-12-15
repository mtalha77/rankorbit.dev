"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { useHireLead } from "@/components/custom-software/hire-lead-provider";
import { csdHireFieldClass as fieldClass } from "@/lib/design/classes";

export function HireConnectForm() {
  const router = useRouter();
  const { lead, updateLead } = useHireLead();
  const [name, setName] = useState(lead.name);
  const [email, setEmail] = useState(lead.email);
  const [message, setMessage] = useState(lead.message);
  const [tried, setTried] = useState(false);

  useEffect(() => {
    setName(lead.name);
    setEmail(lead.email);
    setMessage(lead.message);
  }, [lead.name, lead.email, lead.message]);

  const invalid = {
    name: tried && !name.trim(),
    email: tried && !email.trim(),
    message: tried && !message.trim(),
  };

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTried(true);
    if (!name.trim() || !email.trim() || !message.trim()) return;
    updateLead({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    router.push("/hire-developers/contact");
  }

  return (
    <section
      id="book"
      className="relative z-10 mx-auto w-full max-w-[400px] overflow-hidden rounded-[24px] border border-white bg-white text-left shadow-[0_24px_50px_-28px_rgba(12,16,19,0.4)] sm:max-w-[440px] sm:rounded-[28px] lg:ml-auto lg:mx-0"
    >
      <form onSubmit={onSubmit} className="px-4 py-5 sm:px-6 sm:py-7">
        <h2 className="font-heading text-center text-[17px] leading-[1.25] font-bold tracking-[-0.03em] text-[#0C1013] sm:text-[22px]">
          Let’s connect to help you and your team.
        </h2>

        <label className="mt-5 block text-[13px] font-medium text-[#0C1013] sm:text-[14px]">
          Your name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            autoComplete="name"
            className={`${fieldClass} ${invalid.name ? "border-red-400" : ""}`}
          />
        </label>

        <label className="mt-4 block text-[13px] font-medium text-[#0C1013] sm:text-[14px]">
          Your work email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Your work email"
            autoComplete="email"
            className={`${fieldClass} ${invalid.email ? "border-red-400" : ""}`}
          />
        </label>

        <label className="mt-4 block text-[13px] font-medium text-[#0C1013] sm:text-[14px]">
          How can we help?
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Tell us how we can help."
            rows={3}
            className={`${fieldClass} h-auto min-h-[96px] resize-y py-3 ${invalid.message ? "border-red-400" : ""}`}
          />
        </label>

        <button
          type="submit"
          className="mt-5 flex h-11 w-full cursor-pointer items-center justify-center rounded-[14px] bg-[#0C1013] text-[14px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013] sm:h-12 sm:text-[15px]"
        >
          Jump-start Your Projects
        </button>
      </form>
    </section>
  );
}
