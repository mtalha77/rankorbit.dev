import { NextResponse } from "next/server";
import { markMeetingBookedForEmail } from "@/lib/hubspot-lead";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      force?: boolean;
      since?: string;
    };
    const email = String(body.email || "").trim();
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const result = await markMeetingBookedForEmail(email, {
      force: Boolean(body.force),
      since: body.since ? String(body.since) : undefined,
    });
    if (!result.ok) {
      return NextResponse.json(
        { error: result.error || "Could not mark meeting booked" },
        { status: result.error === "Contact not found" ? 404 : 502 },
      );
    }

    return NextResponse.json({ ok: true, triggered: Boolean(result.triggered) });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
