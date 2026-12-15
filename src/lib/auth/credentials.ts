import { verifyAdminCredentials } from "@/lib/auth/admin-repository";

/** Verify admin login against the MongoDB `admins` collection. */
export async function authenticateAdmin(
  email: string,
  password: string,
): Promise<{ email: string } | null> {
  const admin = await verifyAdminCredentials(email, password);
  if (!admin) return null;
  return { email: admin.email };
}
