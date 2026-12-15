"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { BookingTestimonials } from "@/components/booking/booking-testimonials";
import { BookThankYouPanel } from "@/components/booking/book-thank-you-panel";
import { HubSpotMeetingsEmbed } from "@/components/booking/hubspot-meetings-embed";
import { HEADER_PAD_TOP_CLASS } from "@/components/Header/Header";
import {
  isMeetingBookedMessage,
  parseMeetingBookedDetails,
  type MeetingBookedDetails,
} from "@/lib/hubspot-meeting-message";
import { easeOutExpo as easeOut } from "@/lib/design/motion";

/** HubSpot centers its meeting card (~850px); match that inset on heading. */
const hsFormAlign = "w-full pl-[max(0px,calc((100%-850px)/2))]";

export function StandaloneBookClient({ schedulerUrl }: { schedulerUrl: string }) {
  const [booked, setBooked] = useState(false);
  const [details, setDetails] = useState<MeetingBookedDetails | null>(null);
  const embedShellRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("preview") === "thanks"
    ) {
      setBooked(true);
    }

    const hideEmbedNow = () => {
      const el = embedShellRef.current;
      if (!el) return;
      // Synchronous hide so HubSpot’s confirmation never paints.
      el.style.visibility = "hidden";
      el.style.opacity = "0";
      el.style.pointerEvents = "none";
    };

    const onMessage = (event: MessageEvent) => {
      if (!isMeetingBookedMessage(event)) return;
      hideEmbedNow();
      const parsed = parseMeetingBookedDetails(event);
      flushSync(() => {
        if (parsed) setDetails(parsed);
        setBooked(true);
      });
    };

    // Capture phase so we hide before other listeners / paint.
    window.addEventListener("message", onMessage, true);
    return () => window.removeEventListener("message", onMessage, true);
  }, []);

  return (
    <div
      className={`book-layout flex min-h-[calc(100dvh-5rem)] flex-col overflow-visible bg-white text-[#0C1013] dark:bg-[#0a0a0a] dark:text-white xl:flex-row ${HEADER_PAD_TOP_CLASS}`}
    >
      <section
        className={`book-layout-main relative flex w-full flex-1 flex-col items-start overflow-visible px-5 pb-4 pt-3 sm:px-6 sm:pb-5 sm:pt-4 lg:px-8 lg:pb-5 lg:pt-5 xl:w-[68%] xl:px-10 ${
          booked
            ? "bg-[#F7F9F8] dark:bg-[#0c0f0e]"
            : "bg-white dark:bg-[#0a0a0a]"
        }`}
      >
        {booked && !reduceMotion ? (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: easeOut }}
            style={{
              background: [
                "radial-gradient(820px 480px at 50% -8%, rgba(5, 255, 133, 0.2), transparent 58%)",
                "radial-gradient(640px 400px at 50% 110%, rgba(5, 255, 133, 0.08), transparent 55%)",
              ].join(", "),
            }}
          />
        ) : null}

        <div className="book-hs-column relative flex w-full max-w-[900px] flex-none flex-col items-start lg:w-full">
          {booked ? (
            <div className="flex w-full flex-col">
              <div className="flex w-full items-center justify-center py-12 sm:py-16">
                <BookThankYouPanel details={details} />
              </div>
            </div>
          ) : (
            <div className="book-hs-inner flex w-full flex-none flex-col items-start overflow-visible">
              <div className={`shrink-0 ${hsFormAlign}`}>
                <h1 className="font-heading text-[24px] leading-[1.2] font-black tracking-[-0.02em] [word-spacing:0.07em] text-[#0C1013] dark:text-white sm:text-[30px] sm:leading-[1.18]">
                  Book your call
                </h1>
                <p className="mt-2 text-[14px] leading-[1.5] font-medium text-[#555555] dark:text-zinc-400 sm:text-[15px]">
                  Pick a time that works for you. HubSpot will ask for your
                  details when you confirm.
                </p>
              </div>

              {/*
                Page scroll on .book-shell-root; keep this wrapper
                overflow:visible so HubSpot dates/times stay clickable.
              */}
              <div
                ref={embedShellRef}
                className="book-hs-scroll mt-3 w-full flex-none overflow-visible pb-6 sm:mt-4"
              >
                <HubSpotMeetingsEmbed
                  src={schedulerUrl}
                  className="w-full min-h-[640px]"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="book-layout-aside hidden min-h-0 w-full overflow-hidden xl:block xl:w-[32%] xl:shrink-0 xl:sticky xl:top-20 xl:h-[calc(100dvh-5rem)] xl:self-start">
        <BookingTestimonials />
      </div>
    </div>
  );
}
