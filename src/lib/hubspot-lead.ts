import {
  formatHireLeadSummary,
  formatHireLeadSummaryHtml,
  type HireLead,
} from "@/lib/hire-lead";
import { normalizeIndustry } from "@/lib/industries";
import {
  formatScopeLeadSummary,
  formatScopeLeadSummaryHtml,
  isIndustryLead,
  scopeLeadName,
  scopeLeadSource,
  type ScopeLead,
} from "@/lib/scope-lead";
import {
  formatLeadAlertHtml,
  formatMeetingWhen,
  pageLabel,
} from "@/lib/lead-alert";

type HubSpotResult = {
  ok: boolean;
  mode?: "crm" | "form";
  contactId?: string;
  detailsProperty?: string;
  error?: string;
};

const SHARED_FORM_DATA = {
  name: "rankorbit_form_data",
  label: "Form data",
  description:
    "Single professional email body for a RankOrbit lead and, after booking, their meeting. Use only this token in the internal email.",
} as const;

export const MEETING_BOOKED_SIGNAL = {
  name: "rankorbit_meeting_booked_at",
  label: "RankOrbit meeting booked at",
  description:
    "Timestamp written each time this contact books from the RankOrbit site. Use this property—not Date of last meeting booked in meetings tool—to trigger the internal lead email.",
} as const;

const MEETING_TIME = {
  name: "rankorbit_meeting_when",
  label: "Meeting time",
  description: "Formatted date and time of the meeting booked on the RankOrbit site.",
} as const;

const MEETING_TITLE = {
  name: "rankorbit_meeting_title",
  label: "Meeting title",
  description: "Calendar title of the meeting booked on the RankOrbit site.",
} as const;

type LeadPayload = {
  email: string;
  firstName: string;
  lastName?: string;
  phone: string;
  company: string;
  summaryPlain: string;
  summaryHtml: string;
  detailsProperty: string;
  detailsLabel: string;
  detailsDescription: string;
  pageUri: string;
  pageName: string;
  extraProperties?: Array<{
    name: string;
    label: string;
    description: string;
    value: string;
    fieldType?: "text" | "textarea";
  }>;
};

async function hubspotFetch(path: string, init: RequestInit, token: string) {
  return fetch(`https://api.hubapi.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
}

async function ensureContactProperty(
  token: string,
  name: string,
  label: string,
  description: string,
  fieldType: "text" | "textarea" = "textarea",
) {
  const existing = await hubspotFetch(
    `/crm/v3/properties/contacts/${name}`,
    { method: "GET" },
    token,
  );
  if (existing.ok) return true;

  const created = await hubspotFetch(
    "/crm/v3/properties/contacts",
    {
      method: "POST",
      body: JSON.stringify({
        name,
        label,
        description,
        groupName: "contactinformation",
        type: "string",
        fieldType,
        formField: false,
        hasUniqueValue: false,
        hidden: false,
        displayOrder: 100,
      }),
    },
    token,
  );

  return created.ok;
}

async function findContactIdByEmail(email: string, token: string) {
  const response = await hubspotFetch(
    "/crm/v3/objects/contacts/search",
    {
      method: "POST",
      body: JSON.stringify({
        filterGroups: [
          {
            filters: [
              {
                propertyName: "email",
                operator: "EQ",
                value: email,
              },
            ],
          },
        ],
        properties: ["email"],
        limit: 1,
      }),
    },
    token,
  );

  if (!response.ok) return null;
  const data = (await response.json()) as {
    results?: Array<{ id: string }>;
  };
  return data.results?.[0]?.id ?? null;
}

async function upsertContact(
  token: string,
  properties: Record<string, string>,
  existingId: string | null,
) {
  if (existingId) {
    const response = await hubspotFetch(
      `/crm/v3/objects/contacts/${existingId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ properties }),
      },
      token,
    );
    if (!response.ok) throw new Error(await response.text());
    return existingId;
  }

  const response = await hubspotFetch(
    "/crm/v3/objects/contacts",
    {
      method: "POST",
      body: JSON.stringify({ properties }),
    },
    token,
  );
  if (!response.ok) throw new Error(await response.text());
  const data = (await response.json()) as { id: string };
  return data.id;
}

async function createOrUpdateContact(payload: LeadPayload, token: string) {
  const hasSharedFormData = await ensureContactProperty(
    token,
    SHARED_FORM_DATA.name,
    SHARED_FORM_DATA.label,
    SHARED_FORM_DATA.description,
  );
  const hasDetailsProperty = await ensureContactProperty(
    token,
    payload.detailsProperty,
    payload.detailsLabel,
    payload.detailsDescription,
  );

  const core: Record<string, string> = {
    email: payload.email.trim(),
    firstname: payload.firstName.trim() || payload.email.trim(),
    phone: payload.phone.trim(),
    company: payload.company.trim(),
    message: payload.summaryPlain,
  };
  if (payload.lastName?.trim()) core.lastname = payload.lastName.trim();

  if (hasSharedFormData) {
    core[SHARED_FORM_DATA.name] = payload.summaryPlain;
  }
  if (hasDetailsProperty) {
    core[payload.detailsProperty] = payload.summaryPlain;
  }

  for (const extra of payload.extraProperties ?? []) {
    if (!extra.value.trim()) continue;
    const ready = await ensureContactProperty(
      token,
      extra.name,
      extra.label,
      extra.description,
      extra.fieldType ?? "text",
    );
    if (ready) core[extra.name] = extra.value.trim();
  }

  const existingId = await findContactIdByEmail(payload.email.trim(), token);
  const contactId = await upsertContact(token, core, existingId);
  return {
    contactId,
    detailsProperty: hasSharedFormData
      ? SHARED_FORM_DATA.name
      : hasDetailsProperty
        ? payload.detailsProperty
        : undefined,
  };
}

async function createReadableTimelineNote(
  contactId: string,
  html: string,
  token: string,
) {
  const notesResponse = await hubspotFetch(
    "/crm/v3/objects/notes",
    {
      method: "POST",
      body: JSON.stringify({
        properties: {
          hs_timestamp: Date.now().toString(),
          hs_note_body: html,
        },
        associations: [
          {
            to: { id: contactId },
            types: [
              {
                associationCategory: "HUBSPOT_DEFINED",
                associationTypeId: 202,
              },
            ],
          },
        ],
      }),
    },
    token,
  );
  if (notesResponse.ok) return;

  await hubspotFetch(
    "/engagements/v1/engagements",
    {
      method: "POST",
      body: JSON.stringify({
        engagement: {
          active: true,
          type: "NOTE",
          timestamp: Date.now(),
        },
        associations: {
          contactIds: [Number(contactId)],
        },
        metadata: {
          body: html,
        },
      }),
    },
    token,
  );
}

async function submitHubSpotForm(payload: LeadPayload) {
  const portalId = process.env.HUBSPOT_PORTAL_ID?.trim();
  const formGuid = process.env.HUBSPOT_FORM_GUID?.trim();
  if (!portalId || !formGuid) return null;

  const fields = [
    { name: "email", value: payload.email },
    { name: "firstname", value: payload.firstName },
    { name: "lastname", value: payload.lastName || "" },
    { name: "phone", value: payload.phone },
    { name: "company", value: payload.company },
    { name: "message", value: payload.summaryPlain },
  ].filter((field) => field.value);

  const response = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields,
        context: {
          pageUri: payload.pageUri,
          pageName: payload.pageName,
        },
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`HubSpot form submit failed: ${await response.text()}`);
  }

  return { ok: true as const, mode: "form" as const };
}

async function sendLeadToHubSpot(payload: LeadPayload): Promise<HubSpotResult> {
  if (!payload.email.trim()) {
    return { ok: false, error: "Email is required" };
  }

  const token = process.env.HUBSPOT_ACCESS_TOKEN?.trim();

  if (token) {
    const { contactId, detailsProperty } = await createOrUpdateContact(
      payload,
      token,
    );
    try {
      await createReadableTimelineNote(contactId, payload.summaryHtml, token);
    } catch {
      // Contact property remains the source of truth if notes scope is missing.
    }
    return {
      ok: true,
      mode: "crm",
      contactId,
      detailsProperty,
    };
  }

  const formResult = await submitHubSpotForm(payload);
  if (formResult) return formResult;

  return {
    ok: false,
    error:
      "HubSpot is not configured. Set HUBSPOT_ACCESS_TOKEN or HUBSPOT_PORTAL_ID + HUBSPOT_FORM_GUID.",
  };
}

export async function sendHireLeadToHubSpot(
  lead: HireLead,
): Promise<HubSpotResult> {
  const [firstName, ...rest] = lead.name.trim().split(/\s+/);
  return sendLeadToHubSpot({
    email: lead.email,
    firstName: firstName || lead.name,
    lastName: rest.join(" "),
    phone: lead.phone,
    company: lead.company,
    summaryPlain: formatHireLeadSummary(lead),
    summaryHtml: formatHireLeadSummaryHtml(lead),
    detailsProperty: "hire_lead_details",
    detailsLabel: "Hire Lead Details",
    detailsDescription:
      "Full questionnaire from /hire-developers (single place for the complete flow).",
    pageUri: "https://rankorbit.dev/hire-developers",
    pageName: "Hire developers",
    extraProperties: [
      {
        name: "lead_source_path",
        label: "Page",
        description: "Landing page the lead started from.",
        value: pageLabel("/hire-developers"),
        fieldType: "text",
      },
      {
        name: "project_budget",
        label: "Project budget",
        description: "Monthly budget from the hire-developers form.",
        value: lead.budget,
        fieldType: "text",
      },
      {
        name: "hire_headcount",
        label: "Tech professionals needed",
        description: "Team size from the hire-developers form.",
        value: lead.headcount,
        fieldType: "text",
      },
      {
        name: "hire_duration",
        label: "Engagement length",
        description: "Engagement length from the hire-developers form.",
        value: lead.duration,
        fieldType: "text",
      },
      {
        name: "hire_stack",
        label: "Selected technologies",
        description: "Technologies selected on the hire-developers form.",
        value: lead.technologies.join(", "),
        fieldType: "text",
      },
      {
        name: "hire_help",
        label: "How can we help",
        description: "Help request from the hire-developers form.",
        value: lead.message,
        fieldType: "textarea",
      },
    ],
  });
}

export async function sendScopeLeadToHubSpot(
  lead: ScopeLead,
): Promise<HubSpotResult> {
  const source = scopeLeadSource(lead);
  const industry = isIndustryLead(lead);
  const industryLabel = normalizeIndustry(lead.industry);

  return sendLeadToHubSpot({
    email: lead.email,
    firstName: lead.firstName || scopeLeadName(lead),
    lastName: lead.lastName,
    phone: lead.phone,
    company: lead.company,
    summaryPlain: formatScopeLeadSummary({ ...lead, industry: industryLabel }),
    summaryHtml: formatScopeLeadSummaryHtml({ ...lead, industry: industryLabel }),
    detailsProperty: "custom_software_lead_details",
    detailsLabel: "Custom Software Lead Details",
    detailsDescription: industry
      ? "Full questionnaire from /industries, including the selected industry."
      : "Full questionnaire from /custom-software-development scope form.",
    pageUri: industry
      ? "https://rankorbit.dev/industries"
      : "https://rankorbit.dev/custom-software-development",
    pageName: industry ? "Industries" : "Custom software development",
    extraProperties: [
      ...(industryLabel
        ? [
            {
              name: "project_industry",
              label: "Project industry",
              description: "Industry selected on the RankOrbit industries landing page.",
              value: industryLabel,
              fieldType: "text" as const,
            },
          ]
        : []),
      {
        name: "project_service",
        label: "What do you want to build?",
        description:
          "Service selected on the RankOrbit custom software or industries scope form.",
        value: lead.service,
        fieldType: "text",
      },
      {
        name: "project_budget",
        label: "Project budget",
        description:
          "Budget range selected on the RankOrbit custom software or industries scope form.",
        value: lead.budget,
        fieldType: "text",
      },
      {
        name: "lead_source_path",
        label: "Page",
        description: "Landing page the lead started from.",
        value: pageLabel(source),
        fieldType: "text",
      },
      {
        name: "project_notes",
        label: "Project notes",
        description: "Project details from the RankOrbit scope form.",
        value: lead.project,
        fieldType: "textarea",
      },
    ],
  });
}

type BookedMeeting = {
  createdAt: string;
  title?: string;
  start?: string;
  end?: string;
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function latestMeeting(
  contactId: string,
  token: string,
): Promise<BookedMeeting | null> {
  const associations = await hubspotFetch(
    `/crm/v4/objects/contacts/${contactId}/associations/meetings`,
    { method: "GET" },
    token,
  );
  if (!associations.ok) return null;

  const data = (await associations.json()) as {
    results?: Array<{ toObjectId?: number | string }>;
  };
  const ids = (data.results || [])
    .map((row) => row.toObjectId)
    .filter((id): id is number | string => id != null);
  if (!ids.length) return null;

  let newest: BookedMeeting | null = null;
  for (const id of ids) {
    const meeting = await hubspotFetch(
      `/crm/v3/objects/meetings/${id}?properties=hs_createdate,hs_meeting_title,hs_meeting_start_time,hs_meeting_end_time`,
      { method: "GET" },
      token,
    );
    if (!meeting.ok) continue;
    const body = (await meeting.json()) as {
      properties?: {
        hs_createdate?: string;
        hs_meeting_title?: string;
        hs_meeting_start_time?: string;
        hs_meeting_end_time?: string;
      };
    };
    const created = body.properties?.hs_createdate;
    if (!created) continue;
    if (!newest || created > newest.createdAt) {
      newest = {
        createdAt: created,
        title: body.properties?.hs_meeting_title,
        start: body.properties?.hs_meeting_start_time,
        end: body.properties?.hs_meeting_end_time,
      };
    }
  }
  return newest;
}

const ALERT_CONTACT_PROPERTIES = [
  "email",
  "firstname",
  "lastname",
  "phone",
  "company",
  "project_service",
  "project_budget",
  "project_industry",
  "project_notes",
  "lead_source_path",
  "hire_headcount",
  "hire_duration",
  "hire_stack",
  "hire_help",
  MEETING_BOOKED_SIGNAL.name,
].join(",");

async function writeCombinedAlert(
  contactId: string,
  token: string,
  meeting: BookedMeeting | null,
) {
  const response = await hubspotFetch(
    `/crm/v3/objects/contacts/${contactId}?properties=${ALERT_CONTACT_PROPERTIES}`,
    { method: "GET" },
    token,
  );
  if (!response.ok) return;

  const body = (await response.json()) as {
    properties?: Record<string, string | null>;
  };
  const props = body.properties || {};
  const name = [props.firstname, props.lastname].filter(Boolean).join(" ").trim();

  const ready = await ensureContactProperty(
    token,
    SHARED_FORM_DATA.name,
    SHARED_FORM_DATA.label,
    SHARED_FORM_DATA.description,
  );
  const hasMeetingTime = await ensureContactProperty(
    token,
    MEETING_TIME.name,
    MEETING_TIME.label,
    MEETING_TIME.description,
    "text",
  );
  const hasMeetingTitle = await ensureContactProperty(
    token,
    MEETING_TITLE.name,
    MEETING_TITLE.label,
    MEETING_TITLE.description,
    "text",
  );
  if (!ready) return;

  const lead = {
    name: name || props.email || "",
    email: props.email || "",
    phone: props.phone || "",
    company: props.company || "",
    service: props.project_service || "",
    budget: props.project_budget || "",
    industry: props.project_industry || "",
    project: props.project_notes || "",
    headcount: props.hire_headcount || "",
    duration: props.hire_duration || "",
    technologies: props.hire_stack || "",
    help: props.hire_help || "",
    source: pageLabel(props.lead_source_path || ""),
  };
  const alert = formatLeadAlertHtml(lead, meeting);

  await upsertContact(
    token,
    {
      [SHARED_FORM_DATA.name]: alert,
      message: alert,
      lead_source_path: lead.source,
      ...(hasMeetingTime
        ? { [MEETING_TIME.name]: formatMeetingWhen(meeting) }
        : {}),
      ...(hasMeetingTitle && meeting?.title
        ? { [MEETING_TITLE.name]: meeting.title }
        : {}),
    },
    contactId,
  );
}

export async function markMeetingBookedForEmail(
  email: string,
  options: { force?: boolean; since?: string } = {},
): Promise<{ ok: boolean; triggered?: boolean; error?: string }> {
  const token = process.env.HUBSPOT_ACCESS_TOKEN?.trim();
  if (!token) {
    return { ok: false, error: "HubSpot is not configured." };
  }

  const contactId = await findContactIdByEmail(email.trim(), token);
  if (!contactId) {
    return { ok: false, error: "Contact not found" };
  }

  let meeting = await latestMeeting(contactId, token);
  if (options.force) {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      if (meeting && (!options.since || meeting.createdAt > options.since)) break;
      await sleep(1500);
      meeting = await latestMeeting(contactId, token);
    }
  } else {
    if (!meeting) return { ok: true, triggered: false };
    if (options.since && meeting.createdAt <= options.since) {
      return { ok: true, triggered: false };
    }

    const existing = await hubspotFetch(
      `/crm/v3/objects/contacts/${contactId}?properties=${MEETING_BOOKED_SIGNAL.name}`,
      { method: "GET" },
      token,
    );
    if (existing.ok) {
      const body = (await existing.json()) as {
        properties?: { rankorbit_meeting_booked_at?: string };
      };
      const lastSignal = body.properties?.rankorbit_meeting_booked_at;
      if (lastSignal && lastSignal >= meeting.createdAt) {
        return { ok: true, triggered: false };
      }
    }
  }

  const ready = await ensureContactProperty(
    token,
    MEETING_BOOKED_SIGNAL.name,
    MEETING_BOOKED_SIGNAL.label,
    MEETING_BOOKED_SIGNAL.description,
    "text",
  );
  if (!ready) {
    return { ok: false, error: "Could not create meeting booked property" };
  }

  await writeCombinedAlert(contactId, token, meeting);
  const stamped = new Date().toISOString();
  await upsertContact(
    token,
    { [MEETING_BOOKED_SIGNAL.name]: stamped },
    contactId,
  );
  return { ok: true, triggered: true };
}
