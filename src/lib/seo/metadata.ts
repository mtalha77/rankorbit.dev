import type { Metadata } from "next";
import { BRAND, SHARE_IMAGE } from "./site";

/** Robots setting for pages that must stay out of search results. */
export const NOINDEX: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: true,
};

/**
 * Canonical for a site path. Relative paths resolve against `metadataBase`
 * (set once in the root layout), so the output is always an absolute URL.
 */
export function canonical(path: string): NonNullable<Metadata["alternates"]> {
  return { canonical: path };
}

type PageMetadataInput = {
  path: string;
  title: string;
  description: string;
  /** Absolute or site-relative image URL for link previews. */
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
};

/**
 * Full metadata for a page: title, description, canonical, Open Graph and
 * Twitter card. Use this for new pages; existing pages are migrated to it
 * one approved batch at a time.
 */
export function pageMetadata({
  path,
  title,
  description,
  image,
  type = "website",
  noindex = false,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: canonical(path),
    ...(noindex ? { robots: NOINDEX } : {}),
    openGraph: {
      title,
      description,
      url: path,
      type,
      siteName: BRAND.name,
      locale: "en_US",
      images: [image ? { url: image } : SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image ?? SHARE_IMAGE.url],
    },
  };
}
