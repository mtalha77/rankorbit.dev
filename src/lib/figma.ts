/**
 * Figma showcase catalogue.
 * Thumbnails are served from Cloudinary. Cards open `href` in a new tab.
 */

import { FIGMA_IMAGES } from "@/lib/media";

export type FigmaItem = {
  id: string;
  title: string;
  subtitle: string;
  /** Public Figma file / prototype URL (opens in a new tab). */
  href: string;
  /** Cover image URL (Cloudinary). */
  thumbnail: string;
  /** When true, eligible for the homepage preview (3 everywhere; 4th on iPad). */
  featured?: boolean;
};

export const FIGMA_ITEMS: readonly FigmaItem[] = [
  {
    id: "meddox",
    title: "MedDox.AI",
    subtitle: "Healthcare product UI",
    href: "https://www.figma.com/design/eoGhQLbvzGzzsITxbHKtMI/MedDox.AI?node-id=2211-25458",
    thumbnail: FIGMA_IMAGES.meddox,
    featured: true,
  },
  {
    id: "carl",
    title: "CARL APP",
    subtitle: "Mobile app experience",
    href: "https://www.figma.com/design/cdz0lqfR2ssj3ptJ3uB63j/CARL-APP?node-id=1660-27494",
    thumbnail: FIGMA_IMAGES.carl,
    featured: true,
  },
  {
    id: "raale",
    title: "Raale",
    subtitle: "Brand & product interface",
    href: "https://www.figma.com/design/nLfJaOpudN8mphhSXP2owC/Raale?node-id=2147-3052",
    thumbnail: FIGMA_IMAGES.raale,
    featured: true,
  },
  {
    id: "glam-repair",
    title: "Glam Repair",
    subtitle: "Final UI screens",
    href: "https://www.figma.com/design/HiQkUsliDJXi9o5E0rXXkm/Glam-repair-final-ui?node-id=0-1",
    thumbnail: FIGMA_IMAGES["glam-repair"],
    featured: true,
  },
  {
    id: "we-roof",
    title: "We Roof",
    subtitle: "Roofing platform design",
    href: "https://www.figma.com/design/1bwJ9U0qlRH7nBIskjJkMS/We-Roof?node-id=455-30103",
    thumbnail: FIGMA_IMAGES["we-roof"],
  },
  {
    id: "erg-re-vamp",
    title: "ERG Re-Vamp",
    subtitle: "Website redesign",
    href: "https://www.figma.com/design/VNlrto7B8SXtwnQClwBYJN/ERG-Re-Vamp?node-id=380-1439",
    thumbnail: FIGMA_IMAGES["erg-re-vamp"],
  },
  {
    id: "village",
    title: "Village Rithm",
    subtitle: "Web re-vamp",
    href: "https://www.figma.com/design/vVpnpiIi6aFCG7QvajToz3/Village-Rithm-Web-Re-Vamp--?node-id=4077-546",
    thumbnail: FIGMA_IMAGES.village,
  },
] as const;

/** Homepage preview — 3 featured cards on all widths. */
export const FEATURED_FIGMA_ITEMS: readonly FigmaItem[] = FIGMA_ITEMS.filter(
  (item) => item.featured,
).slice(0, 3);
