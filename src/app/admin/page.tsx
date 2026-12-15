import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogTable } from "@/components/admin/BlogTable";
import { isMongoConfigured } from "@/lib/mongodb";
import { removeLegacyHardcodedBlogs } from "@/lib/blog/remove-legacy";
import { listBlogs } from "@/lib/blog/repository";
import type { BlogListItem } from "@/lib/blog/types";

export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  let blogs: BlogListItem[] = [];
  let loadError: string | null = null;

  if (!isMongoConfigured() && (process.env.NODE_ENV === "production" || process.env.VERCEL)) {
    loadError =
      "MONGODB_URI is missing in Vercel. Add your free MongoDB Atlas connection string, then redeploy.";
  } else {
    try {
      await removeLegacyHardcodedBlogs();
      blogs = await listBlogs({ status: "all" });
    } catch (error) {
      console.error("[admin] Failed to load blogs:", error);
      loadError =
        error instanceof Error
          ? error.message
          : "Could not connect to MongoDB.";
    }
  }

  return (
    <AdminShell
      title="Blogs"
      description="Create, edit, publish, and delete articles."
      actions={
        <Link
          href="/admin/blogs/new"
          className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111] hover:bg-white/90"
        >
          New blog
        </Link>
      }
    >
      {loadError ? (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-5 py-4 text-sm text-amber-200">
          {loadError}
        </div>
      ) : (
        <BlogTable blogs={blogs} />
      )}
    </AdminShell>
  );
}
