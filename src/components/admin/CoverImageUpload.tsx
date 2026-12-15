"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type CoverImageUploadProps = {
  name: string;
  initialUrl?: string;
};

export function CoverImageUpload({
  name,
  initialUrl = "",
}: CoverImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState(initialUrl);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFileChange(file: File | null) {
    if (!file) return;
    setError(null);
    setUploading(true);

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
        throw new Error(data.error || "Upload failed");
      }

      setUrl(data.url);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not upload image to Cloudinary.",
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="inline-flex cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0f0f0f] px-4 py-2 text-sm font-medium text-white/80 hover:bg-white/5">
          {uploading ? "Uploading to Cloudinary…" : "Upload cover"}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            disabled={uploading}
            onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
          />
        </label>
        <input
          type="url"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="Or paste image URL"
          className="w-full flex-1 rounded-xl border border-white/15 bg-[#0f0f0f] px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/35 ring-[#04e885] focus:ring-2"
        />
      </div>

      <input type="hidden" name={name} value={url} />

      {error ? <p className="text-sm text-red-400">{error}</p> : null}

      {url ? (
        <div className="relative aspect-[16/9] w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-white/5">
          <Image src={url} alt="" fill className="object-cover" unoptimized />
        </div>
      ) : null}
    </div>
  );
}
