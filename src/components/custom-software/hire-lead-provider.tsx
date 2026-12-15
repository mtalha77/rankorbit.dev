"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  emptyHireLead,
  readHireLeadFromStorage,
  writeHireLeadToStorage,
  type HireLead,
} from "@/lib/hire-lead";

type HireLeadContextValue = {
  lead: HireLead;
  updateLead: (patch: Partial<HireLead>) => void;
  submitLead: () => Promise<{ ok: boolean; error?: string }>;
};

const HireLeadContext = createContext<HireLeadContextValue | null>(null);

export function HireLeadProvider({ children }: { children: ReactNode }) {
  const [lead, setLead] = useState<HireLead>(emptyHireLead);
  const [hydrated, setHydrated] = useState(false);
  const leadRef = useRef(lead);
  const submitLockRef = useRef(false);

  useEffect(() => {
    setLead(readHireLeadFromStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    leadRef.current = lead;
  }, [lead]);

  useEffect(() => {
    if (!hydrated) return;
    writeHireLeadToStorage(lead);
  }, [lead, hydrated]);

  const updateLead = useCallback((patch: Partial<HireLead>) => {
    setLead((current) => ({
      ...current,
      ...patch,
      // New answers require a fresh HubSpot sync on the book page.
      hubspotSyncedAt: undefined,
    }));
  }, []);

  const submitLead = useCallback(async () => {
    const current = {
      ...readHireLeadFromStorage(),
      ...leadRef.current,
    };

    if (!current.email.trim() || !current.name.trim()) {
      return { ok: false, error: "Name and email are required" };
    }

    if (current.hubspotSyncedAt) {
      return { ok: true };
    }

    if (submitLockRef.current) {
      return { ok: false, error: "Submission already in progress" };
    }

    submitLockRef.current = true;

    try {
      const payload: HireLead = {
        ...current,
        submittedAt: new Date().toISOString(),
      };
      writeHireLeadToStorage(payload);
      setLead(payload);

      const response = await fetch("/api/hire-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        return { ok: false, error: data?.error || "Failed to submit lead" };
      }

      const synced: HireLead = {
        ...payload,
        hubspotSyncedAt: new Date().toISOString(),
      };
      writeHireLeadToStorage(synced);
      setLead(synced);
      return { ok: true };
    } finally {
      submitLockRef.current = false;
    }
  }, []);

  const value = useMemo(
    () => ({ lead, updateLead, submitLead }),
    [lead, updateLead, submitLead],
  );

  return (
    <HireLeadContext.Provider value={value}>{children}</HireLeadContext.Provider>
  );
}

export function useHireLead() {
  const value = useContext(HireLeadContext);
  if (!value) {
    throw new Error("useHireLead must be used within HireLeadProvider");
  }
  return value;
}
