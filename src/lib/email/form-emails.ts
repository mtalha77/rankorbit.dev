import { Resend } from "resend";
import { ORGANIZATION } from "@/lib/organization";

/**
 * One place for every form email the site sends.
 * - Team copy goes to every address in RESEND_TO_EMAIL (comma-separated).
 * - Visitor copy repeats everything they filled in and carries our contact details.
 * - Visitor replies go to REPLY_TO.
 */
export const REPLY_TO = ORGANIZATION.email;

/**
 * Team inboxes come from RESEND_TO_EMAIL, a comma-separated list set in the
 * hosting environment, so no personal address lives in the code. If it is
 * missing, the team copy falls back to the site inbox.
 */
export function teamRecipients(): string[] {
  const listed = (process.env.RESEND_TO_EMAIL || "")
    .split(/[,;\s]+/)
    .map((value) => value.trim())
    .filter((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
  const seen = new Set<string>();
  const unique = listed.filter((address) => {
    const key = address.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return unique.length ? unique : [REPLY_TO];
}

export type DetailRow = [label: string, value: string | undefined | null];

export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const FONT = "font-family:Arial,Helvetica,sans-serif;";
const telHref = `tel:${ORGANIZATION.telephone.replace(/[^+\d]/g, "")}`;

function filled(rows: DetailRow[]) {
  return rows
    .map(([label, value]) => [label, (value || "").trim().slice(0, 5000)] as [string, string])
    .filter(([, value]) => value.length > 0);
}

/** Two-column table: label on the left, value on the right, one line per field. */
export function detailsTableHtml(rows: DetailRow[]) {
  const items = filled(rows);
  if (!items.length) return "";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">${items
    .map(([label, value], index) => {
      const border = index === items.length - 1 ? "none" : "1px solid #E8E6E1";
      return `<tr>
  <td width="150" valign="top" style="width:150px;padding:11px 14px 11px 0;border-bottom:${border};${FONT}font-size:12px;line-height:1.5;letter-spacing:0.06em;text-transform:uppercase;color:#6B7280;">${escapeHtml(label)}</td>
  <td valign="top" style="padding:11px 0;border-bottom:${border};${FONT}font-size:15px;line-height:1.55;color:#0C1013;word-break:break-word;">${escapeHtml(value).replaceAll("\n", "<br />")}</td>
</tr>`;
    })
    .join("")}</table>`;
}

export function detailsText(rows: DetailRow[]) {
  return filled(rows)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}

/** Our contact details, shown in every email a visitor receives. */
export function contactBlockHtml() {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F7F6F2;border:1px solid #E6E4DF;">
  <tr><td style="padding:16px 18px;">
    <p style="margin:0 0 8px;${FONT}font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#049B56;font-weight:700;">How to reach us</p>
    <p style="margin:0;${FONT}font-size:14px;line-height:1.7;color:#0C1013;">
      Email: <a href="mailto:${REPLY_TO}" style="color:#0C1013;text-decoration:underline;">${REPLY_TO}</a><br />
      Phone: <a href="${telHref}" style="color:#0C1013;text-decoration:underline;">${ORGANIZATION.telephoneDisplay}</a><br />
      Website: <a href="https://rankorbit.dev" style="color:#0C1013;text-decoration:underline;">rankorbit.dev</a>
    </p>
    <p style="margin:8px 0 0;${FONT}font-size:13px;line-height:1.5;color:#6B7280;">You can also reply to this email. It goes to ${REPLY_TO}.</p>
  </td></tr>
</table>`;
}

export function contactBlockText() {
  return [
    "How to reach us",
    `Email: ${REPLY_TO}`,
    `Phone: ${ORGANIZATION.telephoneDisplay}`,
    "Website: https://rankorbit.dev",
  ].join("\n");
}

export function emailShell(opts: {
  title: string;
  preheader: string;
  ribbon: string;
  badge: string;
  heading: string;
  intro: string;
  /** Pre-built HTML blocks, stacked with spacing. */
  blocks: string[];
  cta?: { href: string; label: string };
  footer: string;
}) {
  const blocks = opts.blocks
    .filter(Boolean)
    .map((block) => `<tr><td style="padding:20px 28px 0;">${block}</td></tr>`)
    .join("");
  const cta = opts.cta
    ? `<tr><td style="padding:24px 28px 0;"><a href="${opts.cta.href}" style="display:inline-block;background:#04E885;color:#0C1013;${FONT}font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;text-decoration:none;padding:12px 22px;">${escapeHtml(opts.cta.label)}</a></td></tr>`
    : "";
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>${escapeHtml(opts.title)}</title></head>
<body style="margin:0;padding:0;background:#F3F2EE;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(opts.preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3F2EE;padding:32px 16px;"><tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border:1px solid #E6E4DF;">
      <tr><td style="background:#0C1013;padding:22px 28px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="${FONT}font-size:16px;font-weight:700;letter-spacing:-0.02em;color:#ffffff;">rankorbit<span style="color:#04E885;">.dev</span></td>
          <td align="right" style="${FONT}font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#9CA3AF;">${escapeHtml(opts.ribbon)}</td>
        </tr></table>
      </td></tr>
      <tr><td style="padding:28px 28px 0;">
        <p style="margin:0 0 6px;${FONT}font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#049B56;font-weight:700;">${escapeHtml(opts.badge)}</p>
        <h1 style="margin:0 0 8px;${FONT}font-size:22px;line-height:1.3;font-weight:700;color:#0C1013;">${escapeHtml(opts.heading)}</h1>
        <p style="margin:0;${FONT}font-size:14px;line-height:1.55;color:#52525C;">${escapeHtml(opts.intro)}</p>
      </td></tr>
      ${blocks}
      ${cta}
      <tr><td style="padding:28px 0 0;"></td></tr>
      <tr><td style="border-top:1px solid #E6E4DF;padding:16px 28px;background:#FAFAF8;">
        <p style="margin:0;${FONT}font-size:12px;line-height:1.5;color:#9CA3AF;">${escapeHtml(opts.footer)}</p>
      </td></tr>
    </table>
  </td></tr></table>
</body>
</html>`;
}

function sectionTitle(title: string) {
  return `<p style="margin:0 0 6px;${FONT}font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#6B7280;font-weight:700;">${escapeHtml(title)}</p>`;
}

export type FormEmailInput = {
  /** Short form name shown in the header ribbon, e.g. "Contact". */
  form: string;
  /** Page the form was submitted from, e.g. "/contact". */
  source: string;
  visitor: { name: string; email: string };
  /** Everything the visitor filled in, in the order to show it. */
  rows: DetailRow[];
  /** Shown to the team only, after `rows` (e.g. technology choices). */
  teamOnlyRows?: DetailRow[];
  visitorSubject: string;
  visitorHeading: string;
  visitorIntro: string;
  teamSubject: string;
  /** Extra HTML block (already escaped) shown under the details in both emails. */
  extraHtml?: string;
  extraText?: string;
  cta?: { href: string; label: string };
};

export function buildFormEmails(input: FormEmailInput) {
  const details = detailsTableHtml(input.rows);
  const detailsPlain = detailsText(input.rows);
  const teamRows = [...input.rows, ...(input.teamOnlyRows || [])];
  const teamDetails = detailsTableHtml(teamRows);
  const teamDetailsPlain = detailsText(teamRows);

  const visitorHtml = emailShell({
    title: input.visitorSubject,
    preheader: input.visitorIntro,
    ribbon: input.form,
    badge: "Received",
    heading: input.visitorHeading,
    intro: input.visitorIntro,
    blocks: [
      details ? sectionTitle("What you sent us") + details : "",
      input.extraHtml || "",
      contactBlockHtml(),
    ],
    cta: input.cta,
    footer: `Rank Orbit Dev · You are receiving this because you submitted a form on rankorbit.dev${input.source}.`,
  });
  const visitorText = [
    input.visitorHeading,
    "",
    input.visitorIntro,
    "",
    "What you sent us",
    detailsPlain,
    input.extraText ? `\n${input.extraText}` : "",
    "",
    contactBlockText(),
    "",
    "Rank Orbit Dev",
  ]
    .filter((line) => line !== undefined)
    .join("\n");

  const teamHtml = emailShell({
    title: input.teamSubject,
    preheader: `${input.visitor.name} <${input.visitor.email}> on ${input.source}`,
    ribbon: input.form,
    badge: "New submission",
    heading: input.visitor.name || input.visitor.email,
    intro: `Submitted on rankorbit.dev${input.source}. The visitor received a confirmation of what they sent.`,
    blocks: [teamDetails, input.extraHtml || ""],
    cta: {
      href: `mailto:${encodeURIComponent(input.visitor.email)}`,
      label: `Reply to ${input.visitor.name || "the visitor"}`,
    },
    footer: `Sent from rankorbit.dev${input.source} · Replying to this email goes to the visitor.`,
  });
  const teamText = [
    `New ${input.form} submission on rankorbit.dev${input.source}`,
    "",
    teamDetailsPlain,
    input.extraText ? `\n${input.extraText}` : "",
  ].join("\n");

  return {
    visitor: { subject: input.visitorSubject, html: visitorHtml, text: visitorText },
    team: { subject: input.teamSubject, html: teamHtml, text: teamText },
  };
}

export type FormEmailResult =
  | { ok: true }
  | { ok: false; configured: boolean; error: string };

/** Sends the visitor confirmation and the team copy. Never throws. */
export async function sendFormEmails(input: FormEmailInput): Promise<FormEmailResult> {
  try {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const from = process.env.RESEND_FROM_EMAIL?.trim();
    if (!apiKey || !from) {
      return { ok: false, configured: false, error: "Email is not configured" };
    }
    const emails = buildFormEmails(input);
    const resend = new Resend(apiKey);
    const [visitor, team] = await Promise.all([
      resend.emails.send({
        from,
        to: [input.visitor.email],
        replyTo: REPLY_TO,
        subject: emails.visitor.subject,
        html: emails.visitor.html,
        text: emails.visitor.text,
      }),
      resend.emails.send({
        from,
        to: teamRecipients(),
        replyTo: input.visitor.email,
        subject: emails.team.subject,
        html: emails.team.html,
        text: emails.team.text,
      }),
    ]);
    const error = visitor.error || team.error;
    if (error) {
      return { ok: false, configured: true, error: error.message || "Failed to send email" };
    }
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      configured: true,
      error: error instanceof Error ? error.message : "Failed to send email",
    };
  }
}
