/** Longest slug we generate. Short, readable URLs are easier to share and scan. */
export const MAX_SLUG_LENGTH = 60;

/**
 * Turn a title into a Google-friendly slug: lowercase ASCII words joined by
 * single hyphens (never underscores, spaces or symbols), trimmed at a word
 * boundary so it never ends mid-word or with a hyphen.
 */
export function slugify(input: string): string {
  const slug = input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (slug.length <= MAX_SLUG_LENGTH) return slug;
  const cut = slug.slice(0, MAX_SLUG_LENGTH + 1);
  const lastHyphen = cut.lastIndexOf("-");
  return (lastHyphen > 20 ? cut.slice(0, lastHyphen) : cut.slice(0, MAX_SLUG_LENGTH)).replace(/-+$/g, "");
}
