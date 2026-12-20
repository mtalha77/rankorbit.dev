import bcrypt from "bcryptjs";
import { getDb } from "@/lib/mongodb";

export type AdminUser = {
  id: string;
  email: string;
  passwordHash: string;
};

export async function findAdminByEmail(email: string): Promise<AdminUser | null> {
  const db = await getDb();
  const doc = await db.collection("admins").findOne({
    email: email.trim().toLowerCase(),
  });
  if (!doc) return null;

  return {
    id: doc._id.toString(),
    email: String(doc.email),
    passwordHash: String(doc.passwordHash ?? ""),
  };
}

export async function upsertAdminUser(
  email: string,
  password: string,
): Promise<AdminUser> {
  const db = await getDb();
  const normalizedEmail = email.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(password, 10);
  const now = new Date();

  await db.collection("admins").updateOne(
    { email: normalizedEmail },
    {
      $set: {
        email: normalizedEmail,
        passwordHash,
        updatedAt: now,
      },
      $setOnInsert: {
        createdAt: now,
      },
    },
    { upsert: true },
  );

  try {
    // Matches the index the seed script creates (default name email_1).
    await db.collection("admins").createIndex({ email: 1 }, { unique: true });
  } catch (error) {
    // 85/86: an equivalent index already exists under another name or options.
    const code = (error as { code?: number }).code;
    if (code !== 85 && code !== 86) throw error;
  }

  const saved = await findAdminByEmail(normalizedEmail);
  if (!saved) {
    throw new Error("Failed to save admin user.");
  }
  return saved;
}

export async function verifyAdminCredentials(
  email: string,
  password: string,
): Promise<AdminUser | null> {
  const admin = await findAdminByEmail(email);
  if (!admin?.passwordHash) return null;

  const ok = await bcrypt.compare(password, admin.passwordHash);
  return ok ? admin : null;
}

/** Verify current password, then store a new bcrypt hash in MongoDB `admins`. */
export async function updateAdminPassword(
  email: string,
  currentPassword: string,
  newPassword: string,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const admin = await findAdminByEmail(email);
  if (!admin?.passwordHash) {
    return { ok: false, message: "Admin account not found." };
  }

  const matches = await bcrypt.compare(currentPassword, admin.passwordHash);
  if (!matches) {
    return { ok: false, message: "Current password is incorrect." };
  }

  if (newPassword.length < 8) {
    return {
      ok: false,
      message: "New password must be at least 8 characters.",
    };
  }

  const passwordHash = await bcrypt.hash(newPassword, 10);
  const db = await getDb();
  const result = await db.collection("admins").updateOne(
    { email: admin.email },
    {
      $set: {
        passwordHash,
        updatedAt: new Date(),
      },
    },
  );

  if (result.matchedCount === 0) {
    return { ok: false, message: "Could not update password in the database." };
  }

  return { ok: true };
}
