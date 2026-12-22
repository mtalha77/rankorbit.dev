"use client";

import { useEffect } from "react";
import { isMeetingBookedMessage } from "@/lib/hubspot-meeting-message";

export function useHubSpotMeetingBooked(email: string | undefined) {
  useEffect(() => {
    const trimmed = email?.trim();
    if (!trimmed) return;

    const since = new Date().toISOString();
    let cancelled = false;
    let finished = false;

    async function notify(force: boolean) {
      if (cancelled || finished) return;
      const response = await fetch("/api/meeting-booked", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, force, since }),
      });
      if (cancelled) return;
      if (!response.ok) return;
      const data = (await response.json().catch(() => null)) as {
        triggered?: boolean;
      } | null;
      if (data?.triggered) {
        finished = true;
        // Analytics: the visitor booked a call (no personal data).
        (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "meeting_booked" });
      }
    }

    const onMessage = (event: MessageEvent) => {
      if (!isMeetingBookedMessage(event)) return;
      void notify(true);
    };

    window.addEventListener("message", onMessage);
    const first = window.setTimeout(() => void notify(false), 4000);
    const poll = window.setInterval(() => void notify(false), 8000);
    const stop = window.setTimeout(() => {
      finished = true;
    }, 10 * 60 * 1000);

    return () => {
      cancelled = true;
      window.removeEventListener("message", onMessage);
      window.clearTimeout(first);
      window.clearInterval(poll);
      window.clearTimeout(stop);
    };
  }, [email]);
}
