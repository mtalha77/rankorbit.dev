import { NextResponse } from "next/server";
import { sendFormEmails } from "@/lib/email/form-emails";

type ContactPayload = {
  name: string;
  email: string;
  company: string;
  phone: string;
  project: string;
  budget: string;
  timeline: string;
};

function asPayload(body: unknown): ContactPayload | null {
  if (!body || typeof body !== "object") return null;
  const raw = body as Record<string, unknown>;
  return {
    name: String(raw.name || "").trim().slice(0, 120),
    email: String(raw.email || "").trim().slice(0, 200),
    company: String(raw.company || "").trim().slice(0, 160),
    phone: String(raw.phone || "").trim().slice(0, 40),
    project: String(raw.project || "").trim().slice(0, 5000),
    budget: String(raw.budget || "").trim().slice(0, 120),
    timeline: String(raw.timeline || "").trim().slice(0, 120),
  };
}

export async function POST(request: Request) {
  try {
    const payload = asPayload(await request.json());
    if (!payload) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    if (!payload.name || !payload.project || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      return NextResponse.json(
        { error: "Name, a valid email, and project are required" },
        { status: 400 },
      );
    }

    const result = await sendFormEmails({
      form: "Contact",
      source: "/contact",
      visitor: { name: payload.name, email: payload.email },
      rows: [
        ["Name", payload.name],
        ["Email", payload.email],
        ["Product or business", payload.company],
        ["Phone", payload.phone],
        ["Budget", payload.budget],
        ["Timeline", payload.timeline],
        ["Your project", payload.project],
      ],
      visitorSubject: "We received your message | Rank Orbit Dev",
      visitorHeading: `Thanks, ${payload.name}`,
      visitorIntro:
        "We received your message. Our team will review it and reply by email.",
      teamSubject: `New contact: ${payload.name}`,
    });

    if (!result.ok) {
      return NextResponse.json(
        { error: result.configured ? result.error : "Resend is not configured" },
        { status: result.configured ? 502 : 500 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}
