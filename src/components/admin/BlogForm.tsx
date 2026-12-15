"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import type { ActionResult } from "@/app/admin/actions";
import {
  AdminToast,
  type AdminToastState,
} from "@/components/admin/AdminToast";
import { CoverImageUpload } from "@/components/admin/CoverImageUpload";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { slugify } from "@/lib/blog/slug";
import type { Blog } from "@/lib/blog/types";

type BlogFormProps = {
  mode: "create" | "edit";
  initial?: Blog;
  action: (
    prev: ActionResult | null,
    formData: FormData,
  ) => Promise<ActionResult>;
  /** Optional toast when landing after create redirect. */
  initialToast?: AdminToastState;
};

const initialState: ActionResult = { ok: false };

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-[#0f0f0f] px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 ring-[#04e885] focus:ring-2";

export function BlogForm({
  mode,
  initial,
  action,
  initialToast = null,
}: BlogFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial?.slug));
  const [toast, setToast] = useState<AdminToastState>(initialToast);

  const autoSlug = useMemo(() => slugify(title), [title]);

  useEffect(() => {
    if (!state?.message) return;
    setToast({
      tone: state.ok ? "success" : "error",
      message: state.message,
    });
  }, [state]);

  return (
    <>
      <AdminToast toast={toast} onClose={() => setToast(null)} />
      <form
        action={formAction}
        className="space-y-6 rounded-2xl border border-white/10 bg-[#141414] p-5 sm:p-7"
      >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <label
            className="mb-1.5 block text-sm font-medium text-white/80"
            htmlFor="title"
          >
            Title
          </label>
          <input
            id="title"
            name="title"
            required
            value={title}
            onChange={(event) => {
              const next = event.target.value;
              setTitle(next);
              if (!slugTouched) setSlug(slugify(next));
            }}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-white/80"
            htmlFor="slug"
          >
            Slug
          </label>
          <input
            id="slug"
            name="slug"
            value={slug || autoSlug}
            onChange={(event) => {
              setSlugTouched(true);
              setSlug(event.target.value);
            }}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-white/80"
            htmlFor="category"
          >
            Category
          </label>
          <input
            id="category"
            name="category"
            required
            defaultValue={initial?.category ?? ""}
            placeholder="Product, Hiring, Engineering…"
            className={fieldClass}
          />
        </div>

        <div className="md:col-span-2">
          <label
            className="mb-1.5 block text-sm font-medium text-white/80"
            htmlFor="excerpt"
          >
            Excerpt
          </label>
          <textarea
            id="excerpt"
            name="excerpt"
            required
            rows={3}
            defaultValue={initial?.excerpt ?? ""}
            className={fieldClass}
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-white/80">
            Cover image
          </label>
          <CoverImageUpload name="coverImage" initialUrl={initial?.coverImage} />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-white/80">
            Content
          </label>
          <p className="mb-2 text-xs text-white/40">
            Use the toolbar to format headings, lists, links, and images.
          </p>
          <RichTextEditor
            name="content"
            initialHtml={initial?.content}
            label="Start writing your blog post…"
          />
        </div>

        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-white/80"
            htmlFor="tags"
          >
            Tags
          </label>
          <input
            id="tags"
            name="tags"
            defaultValue={initial?.tags.join(", ") ?? ""}
            placeholder="mvp, teams, react"
            className={fieldClass}
          />
        </div>

        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-white/80"
            htmlFor="status"
          >
            Status
          </label>
          <div className="relative">
            <select
              id="status"
              name="status"
              defaultValue={initial?.status ?? "draft"}
              className="w-full appearance-none rounded-2xl border-2 border-[#2ecc71] bg-[#0f0f0f] px-4 py-3 pr-11 text-sm text-white outline-none transition focus:border-[#27ae60] focus:ring-2 focus:ring-[#2ecc71]/25"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-white"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </div>
        </div>

        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-white/80"
            htmlFor="seoTitle"
          >
            SEO title
          </label>
          <input
            id="seoTitle"
            name="seoTitle"
            defaultValue={initial?.seoTitle ?? ""}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-white/80"
            htmlFor="seoDescription"
          >
            SEO description
          </label>
          <input
            id="seoDescription"
            name="seoDescription"
            defaultValue={initial?.seoDescription ?? ""}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111] hover:bg-white/90 disabled:opacity-60"
        >
          {pending
            ? "Saving…"
            : mode === "create"
              ? "Create blog"
              : "Save changes"}
        </button>
      </div>
      </form>
    </>
  );
}
