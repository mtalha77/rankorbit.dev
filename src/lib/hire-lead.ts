import { formatLeadAlert } from "@/lib/lead-alert";

export type HireLead = {
  name: string;
  email: string;
  message: string;
  company: string;
  phone: string;
  headcount: string;
  duration: string;
  budget: string;
  technologies: string[];
  submittedAt?: string;
  /** Prevents duplicate HubSpot posts from the book page. */
  hubspotSyncedAt?: string;
};

export const emptyHireLead: HireLead = {
  name: "",
  email: "",
  message: "",
  company: "",
  phone: "",
  headcount: "",
  duration: "",
  budget: "",
  technologies: [],
};

export const HIRE_LEAD_STORAGE_KEY = "rankorbit.hire-lead.v1";

function leadFields(lead: HireLead) {
  const tech =
    lead.technologies.length > 0
      ? lead.technologies.join(", ")
      : "Not specified / skipped";

  return {
    tech,
    submittedAt: lead.submittedAt || new Date().toISOString(),
  };
}

/** Plain-text summary for HubSpot contact properties (preserves line breaks). */
export function formatHireLeadSummary(lead: HireLead) {
  const { tech } = leadFields(lead);
  return formatLeadAlert({
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    company: lead.company,
    budget: lead.budget,
    headcount: lead.headcount,
    duration: lead.duration,
    technologies: tech,
    help: lead.message,
    source: "/hire-developers",
  });
}

/** HTML summary for HubSpot timeline notes (renders with real line breaks). */
export function formatHireLeadSummaryHtml(lead: HireLead) {
  const { tech, submittedAt } = leadFields(lead);
  const esc = (value: string) =>
    value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const row = (label: string, value: string) =>
    `<div style="margin:0 0 6px 0;"><strong>${esc(label)}:</strong> ${esc(value || "—")}</div>`;

  return `
<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.45;color:#0C1013;">
  <div style="font-size:16px;font-weight:700;margin:0 0 12px 0;">Hire Developers — Full Flow</div>

  <div style="margin:0 0 14px 0;padding:12px;background:#F5F7F6;border-radius:8px;">
    <div style="font-weight:700;margin:0 0 8px 0;">1) Connect</div>
    ${row("Name", lead.name)}
    ${row("Email", lead.email)}
    ${row("How can we help", lead.message)}
  </div>

  <div style="margin:0 0 14px 0;padding:12px;background:#F5F7F6;border-radius:8px;">
    <div style="font-weight:700;margin:0 0 8px 0;">2) Contact Information</div>
    ${row("Company", lead.company)}
    ${row("Phone", lead.phone)}
  </div>

  <div style="margin:0 0 14px 0;padding:12px;background:#F5F7F6;border-radius:8px;">
    <div style="font-weight:700;margin:0 0 8px 0;">3) Team &amp; Budget</div>
    ${row("Tech professionals needed", lead.headcount)}
    ${row("Engagement length", lead.duration)}
    ${row("Estimated monthly budget", lead.budget)}
  </div>

  <div style="margin:0 0 14px 0;padding:12px;background:#F5F7F6;border-radius:8px;">
    <div style="font-weight:700;margin:0 0 8px 0;">4) Technology / Stack</div>
    ${row("Selected technologies", tech)}
  </div>

  <div style="color:#555555;font-size:12px;">
    ${row("Submitted at", submittedAt)}
    ${row("Source", "/hire-developers")}
  </div>
</div>
`.trim();
}

export function readHireLeadFromStorage(): HireLead {
  if (typeof window === "undefined") return emptyHireLead;
  try {
    const raw = window.sessionStorage.getItem(HIRE_LEAD_STORAGE_KEY);
    if (!raw) return emptyHireLead;
    return { ...emptyHireLead, ...JSON.parse(raw) };
  } catch {
    return emptyHireLead;
  }
}

export function writeHireLeadToStorage(lead: HireLead) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(HIRE_LEAD_STORAGE_KEY, JSON.stringify(lead));
}
