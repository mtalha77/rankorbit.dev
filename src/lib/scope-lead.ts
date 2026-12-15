import { formatLeadAlert } from "@/lib/lead-alert";

export type ScopeLead = {
  industry: string;
  service: string;
  budget: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  project: string;
  source: string;
  submittedAt?: string;
  hubspotSyncedAt?: string;
};

export const emptyScopeLead: ScopeLead = {
  industry: "",
  service: "",
  budget: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  project: "",
  source: "/custom-software-development",
};

export const SCOPE_LEAD_STORAGE_KEY = "rankorbit.scope-lead.v1";

export function scopeLeadName(lead: ScopeLead) {
  return [lead.firstName, lead.lastName].filter(Boolean).join(" ").trim();
}

export function scopeLeadSource(lead: ScopeLead) {
  return lead.source?.trim() || "/custom-software-development";
}

export function isIndustryLead(lead: ScopeLead) {
  return scopeLeadSource(lead).startsWith("/industries") || Boolean(lead.industry);
}

export function isRescueLead(lead: ScopeLead) {
  return scopeLeadSource(lead).startsWith("/vibe-code-rescue");
}

export function formatScopeLeadSummary(lead: ScopeLead) {
  return formatLeadAlert({
    name: scopeLeadName(lead),
    email: lead.email,
    phone: lead.phone,
    company: lead.company,
    service: lead.service,
    budget: lead.budget,
    industry: lead.industry,
    project: lead.project,
    source: scopeLeadSource(lead),
  });
}

export function formatScopeLeadSummaryHtml(lead: ScopeLead) {
  const esc = (value: string) =>
    value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const row = (label: string, value: string) =>
    `<div style="margin:0 0 6px 0;"><strong>${esc(label)}:</strong> ${esc(value || "—")}</div>`;

  const industryFlow = isIndustryLead(lead);
  const rescueFlow = isRescueLead(lead);
  const title = industryFlow
    ? "Industries — Full Flow"
    : rescueFlow
      ? "Vibe Code Rescue — Full Flow"
      : "Custom Software Development — Full Flow";
  const serviceLabel = rescueFlow ? "What's broken?" : "What do you want to build?";
  const projectLabel = rescueFlow ? "About the rescue" : "About the project";

  const industryBlock = industryFlow
    ? `
  <div style="margin:0 0 14px 0;padding:12px;background:#F5F7F6;border-radius:8px;">
    <div style="font-weight:700;margin:0 0 8px 0;">1) Industry</div>
    ${row("Selection", lead.industry)}
  </div>`
    : "";

  return `
<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.45;color:#0C1013;">
  <div style="font-size:16px;font-weight:700;margin:0 0 12px 0;">${esc(title)}</div>
  ${industryBlock}

  <div style="margin:0 0 14px 0;padding:12px;background:#F5F7F6;border-radius:8px;">
    <div style="font-weight:700;margin:0 0 8px 0;">${industryFlow ? "2" : "1"}) ${esc(serviceLabel)}</div>
    ${row("Selection", lead.service)}
  </div>

  <div style="margin:0 0 14px 0;padding:12px;background:#F5F7F6;border-radius:8px;">
    <div style="font-weight:700;margin:0 0 8px 0;">${industryFlow ? "3" : "2"}) Budget</div>
    ${row("Selection", lead.budget)}
  </div>

  <div style="margin:0 0 14px 0;padding:12px;background:#F5F7F6;border-radius:8px;">
    <div style="font-weight:700;margin:0 0 8px 0;">${industryFlow ? "4" : "3"}) Contact details</div>
    ${row("Name", scopeLeadName(lead))}
    ${row("Email", lead.email)}
    ${row("Phone", lead.phone)}
    ${row("Company", lead.company)}
  </div>

  <div style="margin:0 0 14px 0;padding:12px;background:#F5F7F6;border-radius:8px;">
    <div style="font-weight:700;margin:0 0 8px 0;">${industryFlow ? "5" : "4"}) ${esc(projectLabel)}</div>
    ${row(projectLabel, lead.project)}
  </div>

  <div style="color:#555555;font-size:12px;">
    ${row("Submitted at", lead.submittedAt || new Date().toISOString())}
    ${row("Source", scopeLeadSource(lead))}
  </div>
</div>
`.trim();
}

export function readScopeLeadFromStorage(): ScopeLead {
  if (typeof window === "undefined") return emptyScopeLead;
  try {
    const raw = window.sessionStorage.getItem(SCOPE_LEAD_STORAGE_KEY);
    if (!raw) return emptyScopeLead;
    return { ...emptyScopeLead, ...JSON.parse(raw) };
  } catch {
    return emptyScopeLead;
  }
}

export function writeScopeLeadToStorage(lead: ScopeLead) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(SCOPE_LEAD_STORAGE_KEY, JSON.stringify(lead));
}
