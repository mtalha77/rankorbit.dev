export type AlertMeeting = {
  title?: string;
  start?: string;
  end?: string;
};

export type AlertLead = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service?: string;
  budget?: string;
  industry?: string;
  project?: string;
  headcount?: string;
  duration?: string;
  technologies?: string;
  help?: string;
  source?: string;
};

function esc(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function text(value?: string) {
  return value?.trim() || "";
}

export function pageLabel(source?: string) {
  const path = source?.trim() || "";
  if (path.includes("hire-developers")) return "Hire Developers";
  if (path.includes("vibe-code-rescue")) return "Vibe Code Rescue";
  if (path.includes("industries")) return "Industries";
  if (path.includes("custom-software")) return "Custom Software Development";
  if (path === "Custom software" || path === "Custom software development") {
    return "Custom Software Development";
  }
  return path || "RankOrbit website";
}

export function formatMeetingWhen(meeting?: AlertMeeting | null) {
  if (!meeting?.start) return "";
  const startDate = new Date(meeting.start);
  if (Number.isNaN(startDate.getTime())) return meeting.start;

  const datePart = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(startDate);

  const timeOpts: Intl.DateTimeFormatOptions = {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
  };
  const startTime = new Intl.DateTimeFormat("en-US", timeOpts).format(startDate);
  if (!meeting.end) return `${datePart} · ${startTime} ET`;

  const endDate = new Date(meeting.end);
  if (Number.isNaN(endDate.getTime())) return `${datePart} · ${startTime} ET`;
  const endTime = new Intl.DateTimeFormat("en-US", timeOpts).format(endDate);
  return `${datePart} · ${startTime} – ${endTime} ET`;
}

function row(label: string, value?: string) {
  const content = text(value);
  if (!content) return "";
  return `<div style="margin:0 0 8px 0;"><span style="color:#667085;">${esc(label)}</span><br><strong>${esc(content)}</strong></div>`;
}

function heading(title: string) {
  return `<div style="margin:20px 0 8px 0;padding:0 0 6px 0;border-bottom:1px solid #e5e7eb;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#667085;">${esc(title)}</div>`;
}

export function formatLeadAlertHtml(
  lead: AlertLead,
  meeting?: AlertMeeting | null,
) {
  const isHire = Boolean(
    lead.headcount || lead.duration || lead.technologies || lead.help,
  );
  const when = formatMeetingWhen(meeting);

  const meetingBlock = meeting
    ? `${heading("Meeting")}${row("When", when)}${row("Calendar", meeting.title)}`
    : "";

  const leadBlock = `${heading("Lead")}${row("Name", lead.name)}${row("Email", lead.email)}${row("Phone", lead.phone)}${row("Company", lead.company)}`;

  const detailBlock = isHire
    ? `${heading("Hiring")}${row("Team size", lead.headcount)}${row("Duration", lead.duration)}${row("Monthly budget", lead.budget)}${row("Stack", lead.technologies)}${row("How we can help", lead.help)}`
    : `${heading("Project")}${row("What they want to build", lead.service)}${row("Budget", lead.budget)}${row("Industry", lead.industry)}${row("Notes", lead.project)}`;

  return `
<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#111827;">
  <div style="margin:0 0 4px 0;font-size:20px;font-weight:700;">${meeting ? "New meeting booked" : "New lead"}</div>
  ${meetingBlock}
  ${leadBlock}
  ${detailBlock}
  ${heading("Source")}${row("Page", pageLabel(lead.source))}
</div>
`.trim();
}

export function formatLeadAlert(lead: AlertLead, meeting?: AlertMeeting | null) {
  return formatLeadAlertHtml(lead, meeting);
}
