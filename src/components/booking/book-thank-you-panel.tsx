"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { MeetingBookedDetails } from "@/lib/hubspot-meeting-message";
import { easeOutExpo as easeOut } from "@/lib/design/motion";

function formatMeetingRange(startIso?: string, endIso?: string): string | null {
  if (!startIso) return null;
  const start = new Date(startIso);
  if (Number.isNaN(start.getTime())) return null;
  const end = endIso ? new Date(endIso) : null;

  const datePart = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(start);

  const timeOpts: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "2-digit",
  };
  const startTime = new Intl.DateTimeFormat(undefined, timeOpts).format(start);
  if (!end || Number.isNaN(end.getTime())) {
    return `${datePart} · ${startTime}`;
  }
  const endTime = new Intl.DateTimeFormat(undefined, timeOpts).format(end);
  return `${datePart} · ${startTime} – ${endTime}`;
}

export function BookThankYouPanel({
  details,
}: {
  details?: MeetingBookedDetails | null;
}) {
  const reduceMotion = useReducedMotion();
  const when = formatMeetingRange(details?.startIso, details?.endIso);

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: easeOut },
        };

  return (
    <motion.div
      role="dialog"
      aria-labelledby="book-thank-you-title"
      aria-modal="true"
      className="flex w-full max-w-[480px] flex-col items-center text-center"
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 22, scale: 0.97, filter: "blur(6px)" }
      }
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.65, ease: easeOut }}
    >
      <motion.span
        className="relative flex size-[72px] items-center justify-center rounded-full bg-[#05FF85] text-[#0C1013] shadow-[0_16px_40px_-12px_rgba(5,255,133,0.7)] sm:size-20"
        initial={reduceMotion ? false : { scale: 0.45, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 18,
          delay: 0.12,
        }}
      >
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-[#05FF85]/40"
          initial={reduceMotion ? false : { scale: 0.85, opacity: 0.8 }}
          animate={{ scale: 1.7, opacity: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: easeOut }}
        />
        <svg
          viewBox="0 0 24 24"
          className="relative size-9 sm:size-10"
          aria-hidden
        >
          <motion.path
            d="M5 12.5 9.5 17 19 7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.3, ease: easeOut }}
          />
        </svg>
      </motion.span>

      <motion.h1
        id="book-thank-you-title"
        className="font-heading mt-8 text-[34px] leading-[1.2] font-black tracking-[-0.02em] [word-spacing:0.07em] text-[#0C1013] dark:text-white sm:mt-9 sm:text-[44px] sm:leading-[1.18]"
        {...fadeUp(0.22)}
      >
        You&apos;re all set
      </motion.h1>

      <motion.p
        className="mt-4 max-w-[400px] text-[15px] leading-[1.5] font-medium text-[#555555] dark:text-zinc-400 sm:text-[16px]"
        {...fadeUp(0.3)}
      >
        {details?.email
          ? `A calendar invite from HubSpot is on its way to ${details.email}.`
          : "A calendar invite from HubSpot is on its way to your inbox."}{" "}
        Check spam if you don&apos;t see it. We&apos;ll talk soon.
      </motion.p>

      {details && (when || details.title || details.name) ? (
        <motion.div
          className="mt-7 w-full max-w-[400px] border border-[#0C1013]/10 bg-white/70 px-5 py-4 text-left dark:border-white/15 dark:bg-white/5 sm:mt-8"
          {...fadeUp(0.34)}
        >
          {details.title ? (
            <p className="font-heading text-[15px] font-semibold tracking-[-0.02em] text-[#0C1013] dark:text-white">
              {details.title}
            </p>
          ) : null}
          {when ? (
            <p
              className={`text-[14px] leading-[1.45] text-[#555555] dark:text-zinc-300 ${
                details.title ? "mt-1.5" : ""
              }`}
            >
              {when}
            </p>
          ) : null}
          {details.name ? (
            <p
              className={`text-[13px] leading-[1.45] text-[#6B7280] dark:text-zinc-400 ${
                when || details.title ? "mt-3 border-t border-[#0C1013]/08 pt-3 dark:border-white/10" : ""
              }`}
            >
              Booked for <span className="text-[#0C1013] dark:text-white">{details.name}</span>
              {details.email ? (
                <>
                  {" "}
                  ·{" "}
                  <a
                    href={`mailto:${details.email}`}
                    className="underline decoration-[#0C1013]/25 underline-offset-2 hover:text-[#05FF85] dark:decoration-white/30"
                  >
                    {details.email}
                  </a>
                </>
              ) : null}
            </p>
          ) : null}
        </motion.div>
      ) : null}

      <motion.div className="mt-9 sm:mt-10" {...fadeUp(0.38)}>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-full bg-[#0C1013] px-8 text-[15px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013] dark:bg-white dark:text-[#0C1013] dark:hover:bg-[#05FF85]"
        >
          Back to home
        </Link>
      </motion.div>
    </motion.div>
  );
}
