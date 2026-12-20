import { createHash, randomBytes } from "node:crypto";
import { getDb } from "@/lib/mongodb";
import { upsertAdminUser } from "@/lib/auth/admin-repository";

/**
 * One-time admin invites. A signed-in admin creates an invite for an email;
 * the invitee opens the link and sets their own password (for an existing admin,
 * the link sets a new password). Only a SHA-256 hash
 * of the token is stored, the link works once and expires after 24 hours.
 */
const INVITE_HOURS = 24;
const COLLECTION = "admin_invites";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email);
}

export async function createAdminInvite(
  email: string,
  createdBy: string,
): Promise<{ ok: true; token: string } | { ok: false; message: string }> {
  const normalized = email.trim().toLowerCase();
  if (!isValidEmail(normalized)) {
    return { ok: false, message: "Enter a valid email address." };
  }
  const token = randomBytes(32).toString("base64url");
  const now = new Date();
  const db = await getDb();
  // A new invite replaces any unused one for the same email.
  await db.collection(COLLECTION).deleteMany({ email: normalized, usedAt: null });
  await db.collection(COLLECTION).insertOne({
    email: normalized,
    tokenHash: hashToken(token),
    createdBy,
    createdAt: now,
    expiresAt: new Date(now.getTime() + INVITE_HOURS * 60 * 60 * 1000),
    usedAt: null,
  });
  return { ok: true, token };
}

export async function findValidInvite(
  token: string,
): Promise<{ email: string } | null> {
  if (!token) return null;
  const db = await getDb();
  const doc = await db.collection(COLLECTION).findOne({
    tokenHash: hashToken(token),
    usedAt: null,
    expiresAt: { $gt: new Date() },
  });
  return doc ? { email: String(doc.email) } : null;
}

export async function acceptAdminInvite(
  token: string,
  password: string,
): Promise<{ ok: true; email: string } | { ok: false; message: string }> {
  const db = await getDb();
  // Mark used first so the same link can never be accepted twice.
  const claimed = await db.collection(COLLECTION).findOneAndUpdate(
    { tokenHash: hashToken(token), usedAt: null, expiresAt: { $gt: new Date() } },
    { $set: { usedAt: new Date() } },
  );
  if (!claimed) {
    return { ok: false, message: "This invite link is invalid, used or expired." };
  }
  const email = String(claimed.email);
  try {
    // Creates the admin, or sets a new password if the email is already an admin.
    await upsertAdminUser(email, password);
  } catch (error) {
    // Give the link back so the invitee can try again.
    await db.collection(COLLECTION).updateOne(
      { _id: claimed._id },
      { $set: { usedAt: null } },
    );
    throw error;
  }
  return { ok: true, email };
}
