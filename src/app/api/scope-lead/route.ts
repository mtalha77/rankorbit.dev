import { NextResponse } from "next/server";
import { sendFormEmails } from "@/lib/email/form-emails";
import { sendScopeLeadToHubSpot } from "@/lib/hubspot-lead";
import { normalizeIndustry } from "@/lib/industries";
import { emptyScopeLead, scopeLeadName, scopeLeadSource, type ScopeLead } from "@/lib/scope-lead";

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

    const source = scopeLeadSource(lead);
    const name = scopeLeadName(lead) || lead.firstName.trim();
    // Email the visitor and the team alongside the CRM write, so a CRM failure
    // never loses the lead and an email failure never blocks the CRM.
    const [result] = await Promise.all([
      sendScopeLeadToHubSpot(lead),
      sendFormEmails({
        form: "Project request",
        source: source.startsWith("/") ? source : "/custom-software-development",
        visitor: { name, email: lead.email.trim() },
        rows: [
          ["Name", name],
          ["Email", lead.email],
          ["Phone", lead.phone],
          ["Company", lead.company],
          ["Industry", lead.industry],
          ["What you want to build", lead.service],
          ["Budget", lead.budget],
          ["Notes", lead.project],
        ],
        visitorSubject: "We received your project request | Rank Orbit Dev",
        visitorHeading: `Thanks, ${lead.firstName.trim()}`,
        visitorIntro:
          "We received your project request. Our team will review it and reply by email.",
        teamSubject: `New project lead: ${name}`,
        cta: { href: "https://rankorbit.dev/book", label: "Book a call" },
      }),
    ]);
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
