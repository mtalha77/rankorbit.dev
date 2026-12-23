import { NextResponse } from "next/server";
import { emptyHireLead, type HireLead } from "@/lib/hire-lead";
import { sendFormEmails } from "@/lib/email/form-emails";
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

    // Email the visitor and the team alongside the CRM write, so a CRM failure
    // never loses the lead and an email failure never blocks the CRM.
    const [result] = await Promise.all([
      sendHireLeadToHubSpot(lead),
      sendFormEmails({
        form: "Hire developers",
        source: "/hire-developers",
        visitor: { name: lead.name.trim(), email: lead.email.trim() },
        rows: [
          ["Name", lead.name],
          ["Email", lead.email],
          ["Phone", lead.phone],
          ["Company", lead.company],
          ["Team size", lead.headcount],
          ["Engagement length", lead.duration],
          ["Monthly budget", lead.budget],
          ["How we can help", lead.message],
        ],
        teamOnlyRows: [["Technologies", lead.technologies.join(", ")]],
        visitorSubject: "We received your request | Rank Orbit Dev",
        visitorHeading: `Thanks, ${lead.name.trim().split(/\s+/)[0]}`,
        visitorIntro:
          "We received your request for developers. Our team will review it and reply by email.",
        teamSubject: `New hire-developers lead: ${lead.name.trim()}`,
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
