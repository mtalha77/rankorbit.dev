import { NextResponse } from "next/server";
import { Resend } from "resend";
import { REPLY_TO, teamRecipients } from "@/lib/email/form-emails";
import { formatMeetingWhen } from "@/lib/lead-alert";

type BookConfirmPayload = {
  email: string;
  name: string;
  startIso?: string;
  endIso?: string;
  title?: string;
};

function asPayload(body: unknown): BookConfirmPayload | null {
  if (!body || typeof body !== "object") return null;
  const raw = body as Record<string, unknown>;
  const email = String(raw.email || "").trim();
  if (!email || !email.includes("@")) return null;
  return {
    email,
    name: String(raw.name || "").trim() || email,
    startIso: String(raw.startIso || "").trim() || undefined,
    endIso: String(raw.endIso || "").trim() || undefined,
    title: String(raw.title || "").trim() || undefined,
  };
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function fieldRow(label: string, value: string, last = false) {
  return `
    <tr>
      <td style="padding:14px 0 ${last ? "0" : "14px"};border-bottom:${last ? "none" : "1px solid #E8E6E1"};">
        <p style="margin:0 0 4px;font-size:11px;line-height:1.4;letter-spacing:0.08em;text-transform:uppercase;color:#6B7280;font-family:Arial,Helvetica,sans-serif;">${label}</p>
        <p style="margin:0;font-size:15px;line-height:1.55;color:#0C1013;font-family:Arial,Helvetica,sans-serif;">${value}</p>
      </td>
    </tr>`;
}

function emailShell(opts: {
  title: string;
  preheader: string;
  badge: string;
  heading: string;
  intro: string;
  bodyRows: string;
  ctaHref: string;
  ctaLabel: string;
  footer: string;
  ribbon?: string;
}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${opts.title}</title>
</head>
<body style="margin:0;padding:0;background:#F3F2EE;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${opts.preheader}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3F2EE;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;border:1px solid #E6E4DF;">
          <tr>
            <td style="background:#0C1013;padding:22px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:700;letter-spacing:-0.02em;color:#ffffff;">
                    rankorbit<span style="color:#04E885;">.dev</span>
                  </td>
                  <td align="right" style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#9CA3AF;">
                    ${opts.ribbon || "Booking"}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 28px 8px;">
              <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#04E885;font-weight:700;">${opts.badge}</p>
              <h1 style="margin:0 0 8px;font-family:Georgia,'Times New Roman',serif;font-size:24px;line-height:1.25;font-weight:600;color:#0C1013;">
                ${opts.heading}
              </h1>
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#6B7280;">
                ${opts.intro}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 28px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${opts.bodyRows}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px 32px;">
              <a href="${opts.ctaHref}" style="display:inline-block;background:#04E885;color:#0C1013;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;text-decoration:none;padding:12px 22px;">
                ${opts.ctaLabel}
              </a>
            </td>
          </tr>
          <tr>
            <td style="border-top:1px solid #E6E4DF;padding:16px 28px;background:#FAFAF8;">
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:#9CA3AF;">
                ${opts.footer}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildVisitorEmail(payload: BookConfirmPayload, when: string) {
  const name = escapeHtml(payload.name);
  const whenSafe = escapeHtml(when || "See your calendar invite for details");
  const title = escapeHtml(payload.title || "Discovery call");

  const html = emailShell({
    title: "Your call is booked",
    preheader: `You're booked with Rank Orbit Dev${when ? ` — ${when}` : ""}.`,
    badge: "Confirmed",
    heading: `You're booked, ${name}`,
    intro:
      "Thanks for scheduling a call. HubSpot also sends a calendar invite to this inbox — add it so you don't miss the meeting.",
    bodyRows: [
      fieldRow("When", whenSafe),
      fieldRow("Meeting", title, true),
    ].join(""),
    ctaHref: "mailto:hello@rankorbit.dev",
    ctaLabel: "Email the team",
    footer:
      "rankorbit.dev · Confirmation for your booked call. Reply to hello@rankorbit.dev if you need to reschedule.",
    ribbon: "Booking",
  });

  const text = [
    `You're booked, ${payload.name}`,
    "",
    "Thanks for scheduling a call with Rank Orbit Dev.",
    when ? `When: ${when}` : "",
    `Meeting: ${payload.title || "Discovery call"}`,
    "",
    "A calendar invite from HubSpot should also arrive in this inbox.",
    "",
    "— rankorbit.dev",
  ]
    .filter(Boolean)
    .join("\n");

  return { html, text };
}

function buildInternalEmail(payload: BookConfirmPayload, when: string) {
  const name = escapeHtml(payload.name);
  const email = escapeHtml(payload.email);
  const whenSafe = escapeHtml(when || "—");
  const title = escapeHtml(payload.title || "Discovery call");
  const mailto = `mailto:${encodeURIComponent(payload.email)}?subject=${encodeURIComponent("Re: your booked call")}`;

  const html = emailShell({
    title: `Call booked: ${name}`,
    preheader: `${name} booked a call${when ? ` — ${when}` : ""}`,
    badge: "New booking",
    heading: name,
    intro: "Someone booked a call through the site scheduler.",
    bodyRows: [
      fieldRow("Name", name),
      fieldRow(
        "Email",
        `<a href="mailto:${email}" style="color:#0C1013;text-decoration:underline;">${email}</a>`,
      ),
      fieldRow("When", whenSafe),
      fieldRow("Meeting", title, true),
    ].join(""),
    ctaHref: mailto,
    ctaLabel: `Email ${name}`,
    footer: "Sent from rankorbit.dev /book · Reply goes to the visitor",
    ribbon: "Booking",
  });

  const text = [
    "New call booked — rankorbit.dev",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    when ? `When: ${when}` : "",
    `Meeting: ${payload.title || "Discovery call"}`,
  ]
    .filter(Boolean)
    .join("\n");

  return { html, text };
}

export async function POST(request: Request) {
  try {
    const payload = asPayload(await request.json());
    if (!payload) {
      return NextResponse.json(
        { error: "Valid booking email is required" },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const from = process.env.RESEND_FROM_EMAIL?.trim();

    if (!apiKey || !from) {
      return NextResponse.json(
        { error: "Resend is not configured" },
        { status: 500 },
      );
    }

    const when = formatMeetingWhen({
      title: payload.title,
      start: payload.startIso,
      end: payload.endIso,
    });

    const visitor = buildVisitorEmail(payload, when);
    const internal = buildInternalEmail(payload, when);
    const resend = new Resend(apiKey);

    const [visitorResult, internalResult] = await Promise.all([
      resend.emails.send({
        from,
        to: [payload.email],
        replyTo: REPLY_TO,
        subject: "You're booked — rankorbit.dev",
        html: visitor.html,
        text: visitor.text,
      }),
      resend.emails.send({
        from,
        to: teamRecipients(),
        replyTo: payload.email,
        subject: `Call booked: ${payload.name}`,
        html: internal.html,
        text: internal.text,
      }),
    ]);

    const error = visitorResult.error || internalResult.error;
    if (error) {
      return NextResponse.json(
        { error: error.message || "Failed to send booking email" },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error" },
      { status: 500 },
    );
  }
}
