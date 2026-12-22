"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  readScopeLeadFromStorage,
  writeScopeLeadToStorage,
  type ScopeLead,
} from "@/lib/scope-lead";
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

export function ScopeBookClient({ schedulerUrl }: { schedulerUrl: string }) {
  const [lead, setLead] = useState<ScopeLead | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const startedRef = useRef(false);
  useHubSpotMeetingBooked(lead?.email);

  useEffect(() => {
    const stored = readScopeLeadFromStorage();
    setLead(stored);
    if (stored.hubspotSyncedAt) setStatus("sent");
  }, []);

  const fullName = [lead?.firstName, lead?.lastName].filter(Boolean).join(" ");
  const iframeSrc = useMemo(
    () =>
      withMeetingPrefill(schedulerUrl, lead?.email || "", fullName),
    [schedulerUrl, lead?.email, fullName],
  );

  useEffect(() => {
    if (!lead) return;
    if (startedRef.current) return;
    if (!lead.email.trim() || !lead.firstName.trim()) return;

    if (lead.hubspotSyncedAt) {
      setStatus("sent");
      startedRef.current = true;
      return;
    }

    startedRef.current = true;
    let cancelled = false;

    async function run() {
      setStatus("sending");
      const payload: ScopeLead = {
        ...lead!,
        submittedAt: new Date().toISOString(),
      };
      writeScopeLeadToStorage(payload);

      const response = await fetch("/api/scope-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (cancelled) return;

      if (!response.ok) {
        startedRef.current = false;
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setStatus("error");
        setError(data?.error || "Could not sync lead to HubSpot");
        return;
      }

      const synced: ScopeLead = {
        ...payload,
        hubspotSyncedAt: new Date().toISOString(),
      };
      writeScopeLeadToStorage(synced);
      setLead(synced);
      setStatus("sent");
      // Analytics: one event per saved lead, with the landing page only (no personal data).
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({
        event: "generate_lead",
        lead_source: synced.source ?? "",
        lead_industry: synced.industry ?? "",
      });
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [lead]);

  return (
    <>
      <p className="mt-3 max-w-xl text-[14px] text-[#555555]">
        {status === "sending"
          ? "Saving your project scope details to HubSpot…"
          : status === "sent"
            ? lead?.industry
              ? `Full scope form saved on your HubSpot contact, including ${lead.industry}. Pick a time below.`
              : "Full scope form saved on your HubSpot contact (Custom Software Lead Details). Pick a time below."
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
