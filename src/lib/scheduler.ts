const raw = process.env.SCHEDULER_URL?.trim() ?? "";
const bookingFormRaw = process.env.HUBSPOT_BOOKING_FORM?.trim() ?? "";

function withEmbed(url: string) {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    parsed.searchParams.set("embed", "true");
    return parsed.toString();
  } catch {
    return url;
  }
}

/** Public HubSpot or Calendly booking link from SCHEDULER_URL. */
export const SCHEDULER_URL = withEmbed(raw);

/** Standalone /book page — HUBSPOT_BOOKING_FORM, falls back to SCHEDULER_URL. */
export const HUBSPOT_BOOKING_FORM_URL = withEmbed(
  bookingFormRaw || raw,
);
