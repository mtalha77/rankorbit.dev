"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState, useTransition } from "react";
import {
  deleteBlogAction,
  toggleBlogStatusAction,
} from "@/app/admin/actions";
import {
  AdminToast,
  type AdminToastState,
} from "@/components/admin/AdminToast";
import { DeleteConfirmCard } from "@/components/admin/DeleteConfirmCard";
import type { BlogListItem } from "@/lib/blog/types";

type BlogTableProps = {
  blogs: BlogListItem[];
};

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export function BlogTable({ blogs }: BlogTableProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [deleteTarget, setDeleteTarget] = useState<BlogListItem | null>(null);
  const [toast, setToast] = useState<AdminToastState>(null);
  const clearToast = useCallback(() => setToast(null), []);

  if (blogs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 bg-[#141414] px-6 py-16 text-center">
        <p className="text-sm text-white/50">No blogs yet.</p>
        <Link
          href="/admin/blogs/new"
          className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#111] hover:bg-white/90"
        >
          Create your first blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <AdminToast toast={toast} onClose={clearToast} />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-[#1a1a1a] text-xs uppercase tracking-wide text-white/40">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Updated</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((blog) => (
                <tr
                  key={blog.id}
                  className="border-b border-white/5 last:border-0"
                >
                  <td className="px-4 py-4">
                    <div className="font-medium text-white">{blog.title}</div>
                    <div className="mt-0.5 text-xs text-white/40">
                      /{blog.slug}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        blog.status === "published"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      {blog.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-white/65">{blog.category}</td>
                  <td className="px-4 py-4 text-white/50">
                    {formatDate(blog.updatedAt)}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/admin/blogs/${blog.id}/edit`}
                        className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 hover:bg-white/5"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        disabled={pending}
                        onClick={() =>
                          startTransition(async () => {
                            const nextStatus =
                              blog.status === "published"
                                ? "draft"
                                : "published";
                            const result = await toggleBlogStatusAction(
                              blog.id,
                              nextStatus,
                            );
                            setToast({
                              tone: result.ok ? "success" : "error",
                              message:
                                result.message ??
                                (result.ok
                                  ? "Status updated."
                                  : "Could not update status."),
                            });
                            router.refresh();
                          })
                        }
                        className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 hover:bg-white/5 disabled:opacity-50"
                      >
                        {blog.status === "published" ? "Unpublish" : "Publish"}
                      </button>
                      <button
                        type="button"
                        disabled={pending}
                        onClick={() => setDeleteTarget(blog)}
                        className="rounded-full border border-red-500/30 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/10 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {deleteTarget ? (
        <DeleteConfirmCard
          title={deleteTarget.title}
          pending={pending}
          onCancel={() => {
            if (!pending) setDeleteTarget(null);
          }}
          onConfirm={() => {
            const id = deleteTarget.id;
            const title = deleteTarget.title;
            startTransition(async () => {
              const result = await deleteBlogAction(id);
              setDeleteTarget(null);
              setToast({
                tone: result.ok ? "success" : "error",
                message:
                  result.message ??
                  (result.ok
                    ? `“${title}” deleted.`
                    : "Could not delete blog."),
              });
              router.refresh();
            });
          }}
        />
      ) : null}
    </>
  );
}
