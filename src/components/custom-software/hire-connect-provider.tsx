"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { useHireLead } from "@/components/custom-software/hire-lead-provider";
import { csdHireFieldClass as fieldClass } from "@/lib/design/classes";

type OpenHireConnect = () => void;

const HireConnectContext = createContext<OpenHireConnect | null>(null);

export function useHireConnect() {
  const open = useContext(HireConnectContext);
  if (!open) {
    throw new Error("useHireConnect must be used within HireConnectProvider");
  }
  return open;
}

export function useOptionalHireConnect() {
  return useContext(HireConnectContext);
}

export function OpenHireConnectButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const open = useHireConnect();

  return (
    <button type="button" onClick={() => open()} className={className}>
      {children}
    </button>
  );
}

export function HireConnectProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { lead, updateLead } = useHireLead();
  const [open, setOpen] = useState(false);
  const [present, setPresent] = useState(false);
  const [active, setActive] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState(lead.name);
  const [email, setEmail] = useState(lead.email);
  const [message, setMessage] = useState(lead.message);
  const [tried, setTried] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (pathname.startsWith("/hire-developers/") && pathname !== "/hire-developers") {
      setOpen(false);
      setActive(false);
      setPresent(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      const timer = window.setTimeout(() => setPresent(false), 280);
      setActive(false);
      return () => window.clearTimeout(timer);
    }
    setPresent(true);
    const frame = window.requestAnimationFrame(() => setActive(true));
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const openForm = useCallback(() => {
    setName(lead.name);
    setEmail(lead.email);
    setMessage(lead.message);
    setTried(false);
    setOpen(true);
  }, [lead.name, lead.email, lead.message]);

  const close = () => setOpen(false);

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
    setOpen(false);
    setActive(false);
    setPresent(false);
    router.push("/hire-developers/contact");
  }

  return (
    <HireConnectContext.Provider value={openForm}>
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
                aria-labelledby="hire-connect-title"
                className={`relative max-h-[90vh] w-full max-w-[520px] overflow-y-auto rounded-[24px] border border-white bg-white text-left shadow-[0_24px_60px_-24px_rgba(12,16,19,0.28)] transition duration-300 sm:rounded-[28px] ${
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
                  className="absolute top-3 right-3 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full border border-[#555555]/20 bg-white text-[#555555] transition hover:rotate-90 hover:bg-[#F5F7F6] sm:top-4 sm:right-4"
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

                <form onSubmit={onSubmit} className="px-4 py-5 sm:px-8 sm:py-8">
                  <h2
                    id="hire-connect-title"
                    className="font-heading pr-10 text-center text-[17px] leading-[1.25] font-bold tracking-[-0.03em] text-[#0C1013] sm:text-[22px]"
                  >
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
              </div>
            </div>,
            document.body,
          )
        : null}
    </HireConnectContext.Provider>
  );
}
