import { NextResponse } from "next/server";
import { sendScopeLeadToHubSpot } from "@/lib/hubspot-lead";
import { normalizeIndustry } from "@/lib/industries";
import { emptyScopeLead, type ScopeLead } from "@/lib/scope-lead";

function asLead(body: unknown): ScopeLead | null {
  if (!body || typeof body !== "object") return null;
  const raw = body as Partial<ScopeLead>;
  return {
    ...emptyScopeLead,
    industry: normalizeIndustry(String(raw.industry || "")),
    service: String(raw.service || ""),
    budget: String(raw.budget || ""),
    firstName: String(raw.firstName || ""),
    lastName: String(raw.lastName || ""),
    email: String(raw.email || ""),
    phone: String(raw.phone || ""),
    company: String(raw.company || ""),
    project: String(raw.project || ""),
    source: String(raw.source || "/custom-software-development"),
    submittedAt: raw.submittedAt ? String(raw.submittedAt) : undefined,
  };
}

export async function POST(request: Request) {
  try {
    const lead = asLead(await request.json());
    if (!lead) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    if (!lead.email.trim() || !lead.firstName.trim()) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 },
      );
    }

    const result = await sendScopeLeadToHubSpot(lead);
    if (!result.ok) {
      return NextResponse.json(
        { error: result.error || "HubSpot submission failed" },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      mode: result.mode,
      contactId: result.contactId,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
