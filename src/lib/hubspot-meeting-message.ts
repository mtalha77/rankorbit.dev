export type MeetingBookedDetails = {
  email: string;
  name: string;
  firstName: string;
  lastName: string;
  startIso?: string;
  endIso?: string;
  title?: string;
};

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object") return null;
  return value as Record<string, unknown>;
}

function msToIso(value: unknown): string | undefined {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n) || n <= 0) return undefined;
  const date = new Date(n);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString();
}

export function isMeetingBookedMessage(event: MessageEvent) {
  const origin = event.origin || "";
  if (!origin.includes("hubspot.com")) return false;

  const data = event.data;
  if (data === "meetingBookSucceeded") return true;
  if (!data || typeof data !== "object") return false;
  return (
    "meetingBookSucceeded" in data &&
    Boolean((data as { meetingBookSucceeded?: unknown }).meetingBookSucceeded)
  );
}

/** Pull contact + slot from HubSpot Meetings embed postMessage when present. */
export function parseMeetingBookedDetails(
  event: MessageEvent,
): MeetingBookedDetails | null {
  if (!isMeetingBookedMessage(event)) return null;
  if (event.data === "meetingBookSucceeded") return null;

  const root = asRecord(event.data);
  const payload = asRecord(root?.meetingsPayload);
  const booking =
    asRecord(payload?.bookingResponse) || asRecord(root?.bookingResponse);
  const post =
    asRecord(booking?.postResponse) || asRecord(payload?.postResponse);
  const contact =
    asRecord(post?.contact) ||
    asRecord(booking?.contact) ||
    asRecord(payload?.contact) ||
    asRecord(root?.contact);
  const timerange =
    asRecord(post?.timerange) ||
    asRecord(booking?.timerange) ||
    asRecord(payload?.timerange);
  const eventInfo =
    asRecord(booking?.event) ||
    asRecord(payload?.event) ||
    asRecord(post?.event);

  const email = String(
    contact?.email || root?.email || payload?.email || "",
  ).trim();
  if (!email) return null;

  const firstName = String(
    contact?.firstName || contact?.firstname || "",
  ).trim();
  const lastName = String(contact?.lastName || contact?.lastname || "").trim();
  const fullName =
    String(contact?.name || contact?.fullName || "").trim() ||
    [firstName, lastName].filter(Boolean).join(" ");

  const title =
    String(
      eventInfo?.meetingName ||
        eventInfo?.title ||
        booking?.meetingName ||
        payload?.meetingName ||
        payload?.userSlug ||
        "",
    ).trim() || undefined;

  return {
    email,
    name: fullName || email,
    firstName,
    lastName,
    startIso: msToIso(
      timerange?.start ?? post?.startTime ?? booking?.startTime,
    ),
    endIso: msToIso(timerange?.end ?? post?.endTime ?? booking?.endTime),
    title,
  };
}
