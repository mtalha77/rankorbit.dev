"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Image from "@tiptap/extension-image";
import {
  Bold,
  Italic,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Code,
  Link2,
  ImageIcon,
  Undo2,
  Redo2,
  Minus,
  X,
} from "lucide-react";
import "./RichTextEditor.css";

type RichTextEditorProps = {
  name: string;
  initialHtml?: string;
  label?: string;
};

type LinkDialogState = {
  open: boolean;
  value: string;
};

function ToolbarButton({
  onClick,
  active,
  disabled,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition ${
        active
          ? "bg-white text-[#111]"
          : "bg-transparent text-white/70 hover:bg-white/10 hover:text-white"
      } disabled:cursor-not-allowed disabled:opacity-40`}
    >
      {children}
    </button>
  );
}

function ToolbarDivider() {
  return (
    <span
      className="mx-1 hidden h-6 w-px bg-white/10 sm:block"
      aria-hidden
    />
  );
}

export function RichTextEditor({
  name,
  initialHtml = "",
  label = "Write your article…",
}: RichTextEditorProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const linkInputRef = useRef<HTMLInputElement>(null);
  const [html, setHtml] = useState(initialHtml || "<p></p>");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [toolbarError, setToolbarError] = useState<string | null>(null);
  const [linkDialog, setLinkDialog] = useState<LinkDialogState>({
    open: false,
    value: "",
  });

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { rel: "noopener noreferrer", target: "_blank" },
      }),
      Image.configure({ allowBase64: false }),
      Placeholder.configure({
        placeholder: label,
      }),
    ],
    content: initialHtml || "<p></p>",
    onUpdate: ({ editor: current }) => {
      setHtml(current.getHTML());
    },
    editorProps: {
      attributes: {
        class: "ro-editor-surface",
        "aria-label": "Blog content editor",
      },
    },
  });

  useEffect(() => {
    if (linkDialog.open) {
      linkInputRef.current?.focus();
      linkInputRef.current?.select();
    }
  }, [linkDialog.open]);

  const openLinkDialog = useCallback(() => {
    if (!editor) return;
    const previous = editor.getAttributes("link").href as string | undefined;
    setToolbarError(null);
    setLinkDialog({ open: true, value: previous ?? "https://" });
  }, [editor]);

  const closeLinkDialog = useCallback(() => {
    setLinkDialog({ open: false, value: "" });
  }, []);

  const applyLink = useCallback(() => {
    if (!editor) return;
    const url = linkDialog.value.trim();

    if (!url || url === "https://") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      closeLinkDialog();
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    closeLinkDialog();
  }, [closeLinkDialog, editor, linkDialog.value]);

  const removeLink = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    closeLinkDialog();
  }, [closeLinkDialog, editor]);

  const onImageFile = useCallback(
    async (file: File | null) => {
      if (!editor || !file) return;
      setToolbarError(null);
      setUploadingImage(true);

      try {
        const body = new FormData();
        body.append("file", file);
        const response = await fetch("/api/admin/upload-image", {
          method: "POST",
          body,
        });
        const data = (await response.json()) as {
          url?: string;
          error?: string;
        };

        if (!response.ok || !data.url) {
          throw new Error(data.error || "Image upload failed");
        }

        editor.chain().focus().setImage({ src: data.url }).run();
      } catch (error) {
        setToolbarError(
          error instanceof Error
            ? error.message
            : "Could not upload image to Cloudinary.",
        );
      } finally {
        setUploadingImage(false);
        if (imageInputRef.current) imageInputRef.current.value = "";
      }
    },
    [editor],
  );

  if (!editor) {
    return (
      <div className="flex min-h-[420px] items-center justify-center rounded-xl border border-white/15 bg-[#0f0f0f] text-sm text-white/45">
        Loading editor…
      </div>
    );
  }

  return (
    <div className="ro-editor relative flex max-h-[min(70vh,44rem)] flex-col overflow-visible rounded-xl border border-white/15 bg-[#0f0f0f]">
      <div className="ro-editor-toolbar z-20 flex shrink-0 flex-wrap items-center gap-0.5 rounded-t-xl border-b border-white/10 bg-[#1a1a1a] px-2 py-2">
        <ToolbarButton
          title="Undo"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().chain().focus().undo().run()}
        >
          <Undo2 className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Redo"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().chain().focus().redo().run()}
        >
          <Redo2 className="size-4" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          title="Bold"
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Italic"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Strikethrough"
          active={editor.isActive("strike")}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <Strikethrough className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Inline code"
          active={editor.isActive("code")}
          onClick={() => editor.chain().focus().toggleCode().run()}
        >
          <Code className="size-4" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          title="Heading 2"
          active={editor.isActive("heading", { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Heading 3"
          active={editor.isActive("heading", { level: 3 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 className="size-4" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          title="Bullet list"
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Numbered list"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Quote"
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          title="Divider"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          <Minus className="size-4" />
        </ToolbarButton>

        <ToolbarDivider />

        <div className="relative">
          <ToolbarButton
            title="Link"
            active={editor.isActive("link") || linkDialog.open}
            onClick={openLinkDialog}
          >
            <Link2 className="size-4" />
          </ToolbarButton>

          {linkDialog.open ? (
            <>
              <button
                type="button"
                className="fixed inset-0 z-20 cursor-default"
                aria-label="Close link popover"
                onClick={closeLinkDialog}
              />
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="insert-link-title"
                className="absolute right-0 top-[calc(100%+0.4rem)] z-30 w-[min(calc(100vw-2rem),20rem)] overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)]"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2.5">
                  <h3
                    id="insert-link-title"
                    className="text-sm font-semibold text-white"
                  >
                    Insert link
                  </h3>
                  <button
                    type="button"
                    onClick={closeLinkDialog}
                    className="rounded-md p-1 text-white/45 hover:bg-white/10 hover:text-white"
                    aria-label="Close"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>

                <div className="space-y-2 px-3 py-3">
                  <label
                    htmlFor="editor-link-url"
                    className="block text-[11px] font-medium uppercase tracking-[0.12em] text-white/40"
                  >
                    URL
                  </label>
                  <input
                    id="editor-link-url"
                    ref={linkInputRef}
                    type="url"
                    value={linkDialog.value}
                    onChange={(event) =>
                      setLinkDialog((prev) => ({
                        ...prev,
                        value: event.target.value,
                      }))
                    }
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        applyLink();
                      }
                      if (event.key === "Escape") {
                        event.preventDefault();
                        closeLinkDialog();
                      }
                    }}
                    placeholder="https://example.com"
                    className="w-full rounded-lg border border-white/15 bg-[#0f0f0f] px-3 py-2 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#04e885]/70 focus:ring-2 focus:ring-[#04e885]/35"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#141414] px-3 py-2.5">
                  <button
                    type="button"
                    onClick={removeLink}
                    className="rounded-full px-2.5 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/10"
                  >
                    Remove
                  </button>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={closeLinkDialog}
                      className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 hover:bg-white/5"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={applyLink}
                      className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#111] hover:bg-white/90"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </div>

        <ToolbarButton
          title="Upload image"
          disabled={uploadingImage}
          onClick={() => imageInputRef.current?.click()}
        >
          <ImageIcon className="size-4" />
        </ToolbarButton>

        <input
          ref={imageInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(event) => onImageFile(event.target.files?.[0] ?? null)}
        />
      </div>

      {uploadingImage ? (
        <p className="shrink-0 border-b border-white/10 bg-[#1a1a1a] px-4 py-2 text-xs text-white/55">
          Uploading image to Cloudinary…
        </p>
      ) : null}

      {toolbarError ? (
        <p className="shrink-0 border-b border-red-500/20 bg-red-500/10 px-4 py-2 text-xs text-red-300">
          {toolbarError}
        </p>
      ) : null}

      <div className="ro-editor-scroll min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain rounded-b-xl">
        <EditorContent editor={editor} />
      </div>
      <input type="hidden" name={name} value={html} readOnly />
    </div>
  );
}
