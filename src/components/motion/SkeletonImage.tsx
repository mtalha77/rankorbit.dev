"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Skeleton handoff: a shimmering placeholder holds the image's space, then hands off to the
 * image with a short crossfade once it has loaded.
 */
export function SkeletonImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "lazy",
  fetchPriority = "auto",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Cached images can finish before hydration, so check once on mount.
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <span
        aria-hidden
        className={`ro-skeleton absolute inset-0 transition-opacity duration-500 ${loaded ? "opacity-0" : "opacity-100"}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        onLoad={() => setLoaded(true)}
        className={`transition-[opacity,filter,transform] duration-700 ease-out ${loaded ? "opacity-100 blur-0" : "opacity-0 blur-sm"} ${imgClassName}`}
      />
    </span>
  );
}
