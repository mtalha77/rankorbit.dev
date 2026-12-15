/**
 * Logo data for “Trusted by leading companies”.
 * Assets served from Cloudinary (see TRUSTED_LOGO_IMAGES).
 *
 * `scale` optically compensates for source padding.
 * `offsetY` corrects content that isn’t centered in its asset.
 */

import { TRUSTED_LOGO_IMAGES } from "@/lib/media";

export type TrustedLogo = {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  /** Optical scale inside the shared slot (1 = default). */
  scale?: number;
  /** Vertical nudge in px (negative = up). */
  offsetY?: number;
};

export const TRUSTED_COMPANIES_HEADING =
  "Technologies and Platforms We Work With";

function logo(
  src: string,
  name: string,
  id: string,
  scale = 1,
  offsetY = 0,
): TrustedLogo {
  return {
    id,
    name,
    src,
    width: 180,
    height: 48,
    scale,
    offsetY,
  };
}

const TIKTOK = logo(TRUSTED_LOGO_IMAGES.tiktok, "TikTok", "tiktok", 1);
const TIKTOK_ALT = logo(
  TRUSTED_LOGO_IMAGES["tiktok-alt"],
  "TikTok",
  "tiktok-alt",
  1.25,
);

/** Primary logos (TikTok kept separate so it can sit at the back). */
const TRUSTED_LOGOS_MAIN: readonly TrustedLogo[] = [
  logo(TRUSTED_LOGO_IMAGES.wordpress, "WordPress", "wordpress", 1.45),
  logo(TRUSTED_LOGO_IMAGES.woocommerce, "WooCommerce", "woocommerce", 1.4),
  // Content sits high in the canvas
  logo(TRUSTED_LOGO_IMAGES.highlevel, "HighLevel", "highlevel", 1.75, 5),
  // Content sits low in the canvas — keep nudged up
  logo(TRUSTED_LOGO_IMAGES.microsoft, "Microsoft", "microsoft", 1.2, -12),
  logo(TRUSTED_LOGO_IMAGES.ahrefs, "Ahrefs", "ahrefs", 1.15),
  logo(TRUSTED_LOGO_IMAGES.shopify, "Shopify", "shopify", 1.2),
  logo(TRUSTED_LOGO_IMAGES.webflow, "Webflow", "webflow", 1.05),
  logo(TRUSTED_LOGO_IMAGES.godaddy, "GoDaddy", "godaddy", 2.15),
  logo(TRUSTED_LOGO_IMAGES.wix, "Wix", "wix", 1.1),
  logo(TRUSTED_LOGO_IMAGES["google-ads"], "Google Ads", "google-ads", 1.55),
  logo(TRUSTED_LOGO_IMAGES.meta, "Meta", "meta", 1.25),
  logo(TRUSTED_LOGO_IMAGES.hubspot, "HubSpot", "hubspot", 1),
  logo(TRUSTED_LOGO_IMAGES.salesforce, "Salesforce", "salesforce", 1.35),
  logo(TRUSTED_LOGO_IMAGES.gsc, "Google Search Console", "gsc", 1.3, -1),
  // Stacked mark reads slightly high
  logo(TRUSTED_LOGO_IMAGES.semrush, "Semrush", "semrush", 1.7, 3),
] as const;

/** Full set — TikTok assets last (“behind” the rest). */
export const TRUSTED_LOGOS: readonly TrustedLogo[] = [
  ...TRUSTED_LOGOS_MAIN,
  TIKTOK,
  TIKTOK_ALT,
] as const;

/** Top row — scrolls right → left; TikTok at the back. */
export const TRUSTED_LOGOS_ROW_A: readonly TrustedLogo[] = TRUSTED_LOGOS;

/** Bottom row — reverse main set, TikTok still at the back. */
export const TRUSTED_LOGOS_ROW_B: readonly TrustedLogo[] = [
  ...[...TRUSTED_LOGOS_MAIN].reverse(),
  TIKTOK,
  TIKTOK_ALT,
];
