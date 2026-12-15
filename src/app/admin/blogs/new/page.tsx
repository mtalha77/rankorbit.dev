import Link from "next/link";
import { createBlogAction } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogForm } from "@/components/admin/BlogForm";

export default function AdminNewBlogPage() {
  return (
    <AdminShell
      title="New blog"
      description="Draft or publish a new article."
      actions={
        <Link
          href="/admin"
          className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white"
        >
          Back to list
        </Link>
      }
    >
      <BlogForm mode="create" action={createBlogAction} />
    </AdminShell>
  );
}
