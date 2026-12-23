import { NextResponse } from "next/server";
import { Resend } from "resend";
import { REPLY_TO, contactBlockHtml, contactBlockText, detailsTableHtml, teamRecipients } from "@/lib/email/form-emails";
import {
  PLATFORM_LABELS,
  STACK_CATS,
  TYPE_LABELS,
  hasMobileApp,
  type BuildType,
  type ConfigState,
  type Feature,
  type Platform,
  type Scale,
  type StackResult,
  type Timeline,
} from "@/components/ScopeConfigurator/logic";
import { FEATS_BY_TYPE, PHASE_LABEL, buildPlan, featureLabel, planText } from "@/components/ScopeConfigurator/plan";
import { sendScopeLeadToHubSpot } from "@/lib/hubspot-lead";
import { emptyScopeLead } from "@/lib/scope-lead";

/**
 * Emails a scope plan to the visitor and to our team, and records the lead.
 * The email body is rebuilt on the server from the picked options only, so this
 * endpoint cannot be used to send arbitrary text to an address.
 */

const SCALES: Scale[] = ["pilot", "mvp", "early", "growth", "scale"];
const TIMELINES: Timeline[] = ["asap", "normal", "comfortable", "flexible"];
const PLATFORMS: Platform[] = ["both", "ios", "android"];

function asState(raw: unknown): ConfigState | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const type = String(r.type || "") as BuildType;
  if (!(type in FEATS_BY_TYPE)) return null;
  const allowed = new Set<Feature>(FEATS_BY_TYPE[type].map(([id]) => id));
  const feats = Array.isArray(r.feats)
    ? [...new Set(r.feats.map((f) => String(f) as Feature).filter((f) => allowed.has(f)))]
    : [];
  const scale = SCALES.includes(r.scale as Scale) ? (r.scale as Scale) : "mvp";
  const tl = TIMELINES.includes(r.tl as Timeline) ? (r.tl as Timeline) : "normal";
  const platform = PLATFORMS.includes(r.platform as Platform) ? (r.platform as Platform) : "both";
  return { type, feats, scale, tl, platform };
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

const FONT = "font-family:Arial,Helvetica,sans-serif;";

function section(title: string, inner: string) {
  return `<tr><td style="padding:18px 28px 0;">
    <p style="margin:0 0 8px;${FONT}font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#049B56;font-weight:700;">${title}</p>
    ${inner}
  </td></tr>`;
}

function list(items: string[]) {
  return `<ul style="margin:0;padding:0 0 0 18px;${FONT}font-size:14px;line-height:1.6;color:#0C1013;">${items
    .map((i) => `<li>${escapeHtml(i)}</li>`)
    .join("")}</ul>`;
}

function planHtml(
  state: ConfigState,
  heading: string,
  intro: string,
  who: { firstName: string; email: string; business: string; phone: string },
  forVisitor: boolean,
) {
  const plan = buildPlan(state);
  if (!plan) return "";
  const label = (f: Feature) => featureLabel(plan.type, f);
  const stackRows = (Object.keys(plan.stack) as (keyof StackResult)[])
    .map((key) => {
      const item = plan.stack[key];
      if (!item) return "";
      return `<tr>
        <td style="padding:8px 12px 8px 0;border-bottom:1px solid #E8E6E1;vertical-align:top;${FONT}font-size:12px;color:#6B7280;white-space:nowrap;">${STACK_CATS[key]}</td>
        <td style="padding:8px 0;border-bottom:1px solid #E8E6E1;${FONT}font-size:14px;color:#0C1013;"><strong>${escapeHtml(item.v)}</strong><br><span style="font-size:13px;color:#52525C;">${escapeHtml(item.w)}</span></td>
      </tr>`;
    })
    .join("");
  const summary = [
    `Product: ${TYPE_LABELS[plan.type]}`,
    ...(hasMobileApp(state) ? [`Phone platforms: ${PLATFORM_LABELS[state.platform ?? "both"]}`] : []),
  ];

  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>${escapeHtml(heading)}</title></head>
<body style="margin:0;padding:0;background:#F3F2EE;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3F2EE;padding:32px 16px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border:1px solid #E6E4DF;">
  <tr><td style="background:#0C1013;padding:22px 28px;${FONT}font-size:16px;font-weight:700;color:#ffffff;">rankorbit<span style="color:#04E885;">.dev</span></td></tr>
  <tr><td style="padding:28px 28px 0;">
    <h1 style="margin:0 0 8px;${FONT}font-size:22px;line-height:1.25;color:#0C1013;">${escapeHtml(heading)}</h1>
    <p style="margin:0;${FONT}font-size:14px;line-height:1.5;color:#52525C;">${escapeHtml(intro)}</p>
  </td></tr>
  <tr><td style="padding:20px 28px 0;">
    <p style="margin:0;${FONT}font-size:40px;line-height:1;font-weight:700;color:#0C1013;">${plan.timeline.w} <span style="font-size:16px;color:#6B7280;">weeks</span></p>
    <p style="margin:6px 0 0;${FONT}font-size:13px;color:#52525C;">Estimate for 2 dedicated developers. We confirm it in a written scope after one call.</p>
  </td></tr>
  ${section(forVisitor ? "Your details" : "Requested by", detailsTableHtml([["Name", who.firstName], ["Email", who.email], ["Product or business", who.business], ["Phone", who.phone]]))}
  ${section("Your product", list(summary))}
  ${section(plan.later.length ? `Launch first, about ${plan.firstWeeks} weeks` : "Launch scope", list(plan.first.map(label)))}
  ${plan.later.length ? section("Add after launch", list(plan.later.map(label))) : ""}
  ${section("How the weeks are spent", list(plan.timeline.phases.map((p) => `${p.r}: ${PHASE_LABEL[p.l] ?? p.l}`)))}
  ${forVisitor ? "" : section("Recommended tech stack", `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${stackRows}</table>`)}
  ${!forVisitor && plan.arch.warnings[0] ? section("Decide this early", `<p style="margin:0;${FONT}font-size:14px;line-height:1.55;color:#0C1013;">${escapeHtml(plan.arch.warnings[0])}</p>`) : ""}
  <tr><td style="padding:24px 28px 30px;">
    <a href="https://rankorbit.dev/book" style="display:inline-block;background:#04E885;color:#0C1013;${FONT}font-size:14px;font-weight:700;text-decoration:none;padding:13px 22px;border-radius:999px;">Book a call about this plan</a>
  </td></tr>
  ${forVisitor ? `<tr><td style="padding:0 28px 28px;">${contactBlockHtml()}</td></tr>` : ""}
  <tr><td style="border-top:1px solid #E6E4DF;padding:16px 28px;background:#FAFAF8;${FONT}font-size:12px;line-height:1.5;color:#9CA3AF;">
    Rank Orbit Dev · You are receiving this because you asked for a copy of your plan on rankorbit.dev/scope. This is an estimate, not a quote.
  </td></tr>
</table></td></tr></table></body></html>`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const firstName = String(body.firstName || "").trim().slice(0, 80);
    const email = String(body.email || "").trim().slice(0, 200);
    const business = String(body.business || "").trim().slice(0, 160);
    const phone = String(body.phone || "").trim().slice(0, 40);
    const who = { firstName, email, business, phone };
    const whoText = [`Name: ${firstName}`, `Email: ${email}`, business ? `Product or business: ${business}` : "", phone ? `Phone: ${phone}` : ""].filter(Boolean).join("\n");
    const state = asState(body.state);

    if (!state) return NextResponse.json({ error: "Pick a product type first" }, { status: 400 });
    if (!firstName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "A name and a valid email are required" }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const from = process.env.RESEND_FROM_EMAIL?.trim();
    if (!apiKey || !from) {
      return NextResponse.json({ error: "Email is not configured" }, { status: 500 });
    }

    const text = planText(state);
    const product = TYPE_LABELS[state.type as BuildType];
    const resend = new Resend(apiKey);

    const [visitor, internal] = await Promise.all([
      resend.emails.send({
        from,
        to: [email],
        replyTo: REPLY_TO,
        subject: `Your ${product} plan from Rank Orbit Dev`,
        html: planHtml(state, `${firstName}, here is your plan`, "This is the plan you built on our scope tool. Share it with your team, and book a call when you want it turned into a written scope.", who, true),
        text: `${firstName}, here is the plan you built on rankorbit.dev/scope.\n\nYour details\n${whoText}\n\n${planText(state, false)}\n\nBook a call: https://rankorbit.dev/book\n\n${contactBlockText()}\n\nRank Orbit Dev`,
      }),
      resend.emails.send({
        from,
        to: teamRecipients(),
        replyTo: email,
        subject: `Scope plan requested: ${firstName} (${product})`,
        html: planHtml(state, `Scope plan sent to ${firstName}`, `${email} asked for a copy of this plan on /scope. They received the same content.`, who, false),
        text: `Scope plan requested on /scope.\n\n${whoText}\n\n${text}`,
      }),
    ]);

    const error = visitor.error || internal.error;
    if (error) return NextResponse.json({ error: error.message || "Failed to send email" }, { status: 502 });

    // Record the lead with the plan attached. A CRM failure must not hide a sent email.
    await sendScopeLeadToHubSpot({
      ...emptyScopeLead,
      firstName,
      email,
      phone,
      company: business,
      service: product,
      project: text,
      source: "/scope",
      submittedAt: new Date().toISOString(),
    }).catch(() => null);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}
