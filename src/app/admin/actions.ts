"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  requireAdminSession,
  sessionCookieOptions,
} from "@/lib/auth/session";
import { authenticateAdmin } from "@/lib/auth/credentials";
import { updateAdminPassword } from "@/lib/auth/admin-repository";
import { acceptAdminInvite, createAdminInvite } from "@/lib/auth/admin-invites";
import { SITE_URL } from "@/lib/seo/site";
import {
  createBlog,
  deleteBlog,
  setBlogStatus,
  updateBlog,
} from "@/lib/blog/repository";
import type { BlogInput, BlogStatus } from "@/lib/blog/types";

export type ActionResult = {
  ok: boolean;
  message?: string;
  id?: string;
  /** One-time setup link returned by inviteAdminAction. */
  link?: string;
};

function parseTags(raw: FormDataEntryValue | null): string[] {
  if (typeof raw !== "string") return [];
  return raw
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function parseBlogInput(formData: FormData): BlogInput {
  const statusRaw = String(formData.get("status") ?? "draft");
  const status: BlogStatus = statusRaw === "published" ? "published" : "draft";

  return {
    title: String(formData.get("title") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    excerpt: String(formData.get("excerpt") ?? ""),
    coverImage: String(formData.get("coverImage") ?? ""),
    content: String(formData.get("content") ?? ""),
    category: String(formData.get("category") ?? ""),
    tags: parseTags(formData.get("tags")),
    seoTitle: String(formData.get("seoTitle") ?? ""),
    seoDescription: String(formData.get("seoDescription") ?? ""),
    status,
  };
}

function validateBlogInput(input: BlogInput): string | null {
  if (!input.title.trim()) return "Title is required.";
  if (!input.excerpt.trim()) return "Excerpt is required.";
  if (!input.content.trim()) return "Content is required.";
  if (!input.category.trim()) return "Category is required.";
  return null;
}

function revalidateBlogPaths(slug?: string) {
  revalidatePath("/admin");
  revalidatePath("/blog");
  if (slug) revalidatePath(`/blog/${slug}`);
}

export async function loginAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { ok: false, message: "Email and password are required." };
  }

  let admin: { email: string } | null = null;
  try {
    admin = await authenticateAdmin(email, password);
  } catch (error) {
    console.error("[admin/login] auth failed:", error);
    return {
      ok: false,
      message: "Could not connect to the database. Check MONGODB_URI.",
    };
  }

  if (!admin) {
    return { ok: false, message: "Invalid email or password." };
  }

  if (!process.env.AUTH_SECRET?.trim()) {
    return {
      ok: false,
      message: "AUTH_SECRET is missing. Add it to .env.local / Vercel.",
    };
  }

  const token = await createAdminSessionToken(admin.email);
  const jar = await cookies();
  jar.set(ADMIN_SESSION_COOKIE, token, sessionCookieOptions());
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  const jar = await cookies();
  jar.set(ADMIN_SESSION_COOKIE, "", { ...sessionCookieOptions(0), maxAge: 0 });
  redirect("/admin/login");
}

export async function changePasswordAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const session = await requireAdminSession();
  const currentPassword = String(formData.get("currentPassword") ?? "");
  const newPassword = String(formData.get("newPassword") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!currentPassword || !newPassword || !confirmPassword) {
    return { ok: false, message: "All password fields are required." };
  }

  if (newPassword !== confirmPassword) {
    return { ok: false, message: "New passwords do not match." };
  }

  if (newPassword === currentPassword) {
    return {
      ok: false,
      message: "New password must be different from the current password.",
    };
  }

  try {
    const result = await updateAdminPassword(
      session.email,
      currentPassword,
      newPassword,
    );
    if (!result.ok) return { ok: false, message: result.message };
    return { ok: true, message: "Password updated in the database." };
  } catch (error) {
    console.error("[admin/profile] password change failed:", error);
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "Could not update password in the database.",
    };
  }
}

export async function createBlogAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  await requireAdminSession();
  const input = parseBlogInput(formData);
  const error = validateBlogInput(input);
  if (error) return { ok: false, message: error };

  try {
    const blog = await createBlog(input);
    revalidateBlogPaths(blog.slug);
    redirect(`/admin/blogs/${blog.id}/edit?created=1`);
  } catch (error) {
    // Next.js redirect() throws; never turn that into a form error.
    if (
      typeof error === "object" &&
      error &&
      "digest" in error &&
      String((error as { digest?: string }).digest).startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Could not create blog.",
    };
  }
}

export async function updateBlogAction(
  id: string,
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  await requireAdminSession();
  const input = parseBlogInput(formData);
  const error = validateBlogInput(input);
  if (error) return { ok: false, message: error };

  try {
    const blog = await updateBlog(id, input);
    if (!blog) return { ok: false, message: "Blog not found." };
    revalidateBlogPaths(blog.slug);
    return { ok: true, message: "Blog updated successfully.", id: blog.id };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Could not update blog.",
    };
  }
}

export async function deleteBlogAction(id: string): Promise<ActionResult> {
  await requireAdminSession();
  try {
    const ok = await deleteBlog(id);
    if (!ok) return { ok: false, message: "Blog not found." };
    revalidateBlogPaths();
    return { ok: true, message: "Blog deleted successfully." };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Could not delete blog.",
    };
  }
}

export async function toggleBlogStatusAction(
  id: string,
  status: BlogStatus,
): Promise<ActionResult> {
  await requireAdminSession();
  try {
    const blog = await setBlogStatus(id, status);
    if (!blog) return { ok: false, message: "Blog not found." };
    revalidateBlogPaths(blog.slug);
    return {
      ok: true,
      message:
        status === "published"
          ? "Blog published successfully."
          : "Blog unpublished successfully.",
      id: blog.id,
    };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error ? error.message : "Could not update status.",
    };
  }
}

export async function inviteAdminAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const session = await requireAdminSession();
  const email = String(formData.get("email") ?? "");
  try {
    const result = await createAdminInvite(email, session.email);
    if (!result.ok) return { ok: false, message: result.message };
    return {
      ok: true,
      message: "Invite created. Send this link to the new admin; it works once and expires in 24 hours.",
      link: `${SITE_URL}/admin/setup?token=${result.token}`,
    };
  } catch (error) {
    console.error("[admin/invite] failed:", error);
    return { ok: false, message: "Could not create the invite." };
  }
}

export async function acceptInviteAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const token = String(formData.get("token") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");

  if (password.length < 12) {
    return { ok: false, message: "Use at least 12 characters." };
  }
  if (password !== confirm) {
    return { ok: false, message: "Passwords do not match." };
  }

  let email: string;
  try {
    const result = await acceptAdminInvite(token, password);
    if (!result.ok) return { ok: false, message: result.message };
    email = result.email;
  } catch (error) {
    console.error("[admin/setup] failed:", error);
    return { ok: false, message: "Could not finish setup." };
  }

  const session = await createAdminSessionToken(email);
  const jar = await cookies();
  jar.set(ADMIN_SESSION_COOKIE, session, sessionCookieOptions());
  redirect("/admin");
}
