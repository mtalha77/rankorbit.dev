import { NextResponse } from "next/server";
import { emptyHireLead, type HireLead } from "@/lib/hire-lead";
import { sendHireLeadToHubSpot } from "@/lib/hubspot-lead";

function asLead(body: unknown): HireLead | null {
  if (!body || typeof body !== "object") return null;
  const raw = body as Partial<HireLead>;
  return {
    ...emptyHireLead,
    name: String(raw.name || ""),
    email: String(raw.email || ""),
    message: String(raw.message || ""),
    company: String(raw.company || ""),
    phone: String(raw.phone || ""),
    headcount: String(raw.headcount || ""),
    duration: String(raw.duration || ""),
    budget: String(raw.budget || ""),
    technologies: Array.isArray(raw.technologies)
      ? raw.technologies.map(String)
      : [],
    submittedAt: raw.submittedAt ? String(raw.submittedAt) : undefined,
  };
}

export async function POST(request: Request) {
  try {
    const lead = asLead(await request.json());
    if (!lead) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    if (!lead.email.trim() || !lead.name.trim()) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 },
      );
    }

    const result = await sendHireLeadToHubSpot(lead);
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
