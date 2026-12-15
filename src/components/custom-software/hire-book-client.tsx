"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useHireLead } from "@/components/custom-software/hire-lead-provider";
import { useHubSpotMeetingBooked } from "@/lib/use-hubspot-meeting-booked";

function withMeetingPrefill(baseUrl: string, email: string, name: string) {
  if (!baseUrl) return "";
  try {
    const url = new URL(baseUrl);
    if (email) url.searchParams.set("email", email);
    if (name) {
      const [first, ...rest] = name.trim().split(/\s+/);
      if (first) url.searchParams.set("firstname", first);
      if (rest.length) url.searchParams.set("lastname", rest.join(" "));
    }
    return url.toString();
  } catch {
    return baseUrl;
  }
}

export function HireBookClient({ schedulerUrl }: { schedulerUrl: string }) {
  const { lead, submitLead } = useHireLead();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    lead.hubspotSyncedAt ? "sent" : "idle",
  );
  const [error, setError] = useState("");
  const startedRef = useRef(false);
  useHubSpotMeetingBooked(lead.email);

  const iframeSrc = useMemo(
    () => withMeetingPrefill(schedulerUrl, lead.email, lead.name),
    [schedulerUrl, lead.email, lead.name],
  );

  useEffect(() => {
    if (startedRef.current) return;
    if (!lead.email.trim() || !lead.name.trim()) return;

    if (lead.hubspotSyncedAt) {
      setStatus("sent");
      startedRef.current = true;
      return;
    }

    startedRef.current = true;
    let cancelled = false;

    async function run() {
      setStatus("sending");
      const result = await submitLead();
      if (cancelled) return;
      if (!result.ok) {
        // Allow a manual retry later if needed.
        startedRef.current = false;
        setStatus("error");
        setError(result.error || "Could not sync lead to HubSpot");
        return;
      }
      setStatus("sent");
    }

    void run();
    return () => {
      cancelled = true;
    };
    // Intentionally once when identity fields are ready — not on every lead change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lead.email, lead.name, lead.hubspotSyncedAt, submitLead]);

  return (
    <>
      <p className="mt-3 max-w-xl text-[14px] text-[#555555]">
        {status === "sending"
          ? "Saving your full hire flow to HubSpot…"
          : status === "sent"
            ? "Full questionnaire saved on your HubSpot contact (Hire Lead Details). Pick a time below."
            : status === "error"
              ? `Could not sync lead automatically${error ? `: ${error}` : ""}. You can still book a call below.`
              : "Pick a time that works for you."}
      </p>

      <div className="mt-8 w-full overflow-hidden">
        {iframeSrc ? (
          <iframe
            src={iframeSrc}
            title="Book your call"
            className="h-[760px] w-full border-0"
          />
        ) : (
          <div className="flex h-[760px] items-center justify-center px-6 text-[#555555]">
            Scheduler is not configured.
          </div>
        )}
      </div>
    </>
  );
}
