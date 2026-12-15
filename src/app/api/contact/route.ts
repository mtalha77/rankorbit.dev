import { NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  name: string;
  email: string;
  company: string;
  project: string;
  budget: string;
  timeline: string;
};

function asPayload(body: unknown): ContactPayload | null {
  if (!body || typeof body !== "object") return null;
  const raw = body as Record<string, unknown>;
  return {
    name: String(raw.name || "").trim(),
    email: String(raw.email || "").trim(),
    company: String(raw.company || "").trim(),
    project: String(raw.project || "").trim(),
    budget: String(raw.budget || "").trim(),
    timeline: String(raw.timeline || "").trim(),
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
                    Contact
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

/** Internal tracking email → RESEND_TO_EMAIL */
function buildInternalEmail(payload: ContactPayload) {
  const name = escapeHtml(payload.name);
  const email = escapeHtml(payload.email);
  const company = escapeHtml(payload.company || "—");
  const project = escapeHtml(payload.project).replaceAll("\n", "<br />");
  const budget = escapeHtml(payload.budget || "—");
  const timeline = escapeHtml(payload.timeline || "—");
  const mailto = `mailto:${encodeURIComponent(payload.email)}?subject=${encodeURIComponent("Re: your project inquiry")}`;

  const html = emailShell({
    title: `New contact from ${name}`,
    preheader: `New inquiry from ${name}${payload.company ? ` at ${company}` : ""} — ${budget} · ${timeline}`,
    badge: "New submission",
    heading: name,
    intro: "Someone reached out through the site contact form.",
    bodyRows: [
      fieldRow("Name", name),
      fieldRow(
        "Email",
        `<a href="mailto:${email}" style="color:#0C1013;text-decoration:underline;">${email}</a>`,
      ),
      fieldRow("Company", company),
      fieldRow("Budget", budget),
      fieldRow("Timeline", timeline),
      fieldRow("Project", project, true),
    ].join(""),
    ctaHref: mailto,
    ctaLabel: `Reply to ${name}`,
    footer:
      "Sent from the rankorbit.dev contact form · Reply goes to the visitor",
  });

  const text = [
    "New contact form submission — rankorbit.dev",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company: ${payload.company || "—"}`,
    `Budget: ${payload.budget || "—"}`,
    `Timeline: ${payload.timeline || "—"}`,
    "",
    "Project:",
    payload.project,
  ].join("\n");

  return { html, text };
}

/** Confirmation email → the address the visitor entered */
function buildVisitorEmail(payload: ContactPayload) {
  const name = escapeHtml(payload.name);
  const project = escapeHtml(payload.project).replaceAll("\n", "<br />");
  const budget = escapeHtml(payload.budget || "—");
  const timeline = escapeHtml(payload.timeline || "—");
  const company = escapeHtml(payload.company || "—");

  const html = emailShell({
    title: "We received your message",
    preheader: `Thanks ${name} — we got your inquiry and will get back to you soon.`,
    badge: "Message received",
    heading: `Thanks, ${name}`,
    intro:
      "We received your inquiry. Our team will review it and reply by email soon.",
    bodyRows: [
      fieldRow("Company", company),
      fieldRow("Budget", budget),
      fieldRow("Timeline", timeline),
      fieldRow("Your project", project, true),
    ].join(""),
    ctaHref: "mailto:hello@rankorbit.dev",
    ctaLabel: "Email the team",
    footer:
      "rankorbit.dev · This is an automated confirmation of your contact form submission",
  });

  const text = [
    `Thanks, ${payload.name} — we received your message.`,
    "",
    "Our team will review it and reply by email soon.",
    "",
    `Company: ${payload.company || "—"}`,
    `Budget: ${payload.budget || "—"}`,
    `Timeline: ${payload.timeline || "—"}`,
    "",
    "Your project:",
    payload.project,
    "",
    "— rankorbit.dev",
  ].join("\n");

  return { html, text };
}

export async function POST(request: Request) {
  try {
    const payload = asPayload(await request.json());
    if (!payload) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    if (!payload.name || !payload.email || !payload.project) {
      return NextResponse.json(
        { error: "Name, email, and project are required" },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const from = process.env.RESEND_FROM_EMAIL?.trim();
    const to = process.env.RESEND_TO_EMAIL?.trim();

    if (!apiKey || !from || !to) {
      return NextResponse.json(
        { error: "Resend is not configured" },
        { status: 500 },
      );
    }

    const internal = buildInternalEmail(payload);
    const visitor = buildVisitorEmail(payload);
    const resend = new Resend(apiKey);

    const [internalResult, visitorResult] = await Promise.all([
      resend.emails.send({
        from,
        to: [to],
        replyTo: payload.email,
        subject: `New contact: ${payload.name}`,
        html: internal.html,
        text: internal.text,
      }),
      resend.emails.send({
        from,
        to: [payload.email],
        replyTo: "hello@rankorbit.dev",
        subject: "We received your message — rankorbit.dev",
        html: visitor.html,
        text: visitor.text,
      }),
    ]);

    const error = internalResult.error || visitorResult.error;
    if (error) {
      return NextResponse.json(
        { error: error.message || "Failed to send email" },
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
