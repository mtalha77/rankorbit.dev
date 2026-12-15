import Link from "next/link";
import { notFound } from "next/navigation";
import { updateBlogAction } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogForm } from "@/components/admin/BlogForm";
import { getBlogById } from "@/lib/blog/repository";

type EditBlogPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string }>;
};

export default async function AdminEditBlogPage({
  params,
  searchParams,
}: EditBlogPageProps) {
  const { id } = await params;
  const query = await searchParams;
  const blog = await getBlogById(id);
  if (!blog) notFound();

  const boundUpdate = updateBlogAction.bind(null, id);

  return (
    <AdminShell
      title="Edit blog"
      description={
        query.created === "1"
          ? "Blog created. You can keep editing here."
          : `Last updated ${new Date(blog.updatedAt).toLocaleString()}`
      }
      actions={
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/blog/${blog.slug}`}
            target="_blank"
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white"
          >
            Preview
          </Link>
          <Link
            href="/admin"
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white"
          >
            Back to list
          </Link>
        </div>
      }
    >
      <BlogForm
        mode="edit"
        initial={blog}
        action={boundUpdate}
        initialToast={
          query.created === "1"
            ? {
                tone: "success",
                message: "Blog created successfully.",
              }
            : null
        }
      />
    </AdminShell>
  );
}
