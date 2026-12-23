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

/** Build tools and platforms only. Marketing tools are left out: this site does not sell marketing. */
const TRUSTED_LOGOS_MAIN: readonly TrustedLogo[] = [
  logo(TRUSTED_LOGO_IMAGES.wordpress, "WordPress", "wordpress", 1.45),
  logo(TRUSTED_LOGO_IMAGES.woocommerce, "WooCommerce", "woocommerce", 1.4),
  // Content sits low in the canvas — keep nudged up
  logo(TRUSTED_LOGO_IMAGES.microsoft, "Microsoft", "microsoft", 1.2, -12),
  logo(TRUSTED_LOGO_IMAGES.shopify, "Shopify", "shopify", 1.2),
  logo(TRUSTED_LOGO_IMAGES.webflow, "Webflow", "webflow", 1.05),
  logo(TRUSTED_LOGO_IMAGES.godaddy, "GoDaddy", "godaddy", 2.15),
  logo(TRUSTED_LOGO_IMAGES.wix, "Wix", "wix", 1.1),
  logo(TRUSTED_LOGO_IMAGES.hubspot, "HubSpot", "hubspot", 1),
  logo(TRUSTED_LOGO_IMAGES.salesforce, "Salesforce", "salesforce", 1.35),
] as const;

export const TRUSTED_LOGOS: readonly TrustedLogo[] = TRUSTED_LOGOS_MAIN;

/** Top row, scrolls right to left. */
export const TRUSTED_LOGOS_ROW_A: readonly TrustedLogo[] = TRUSTED_LOGOS;

/** Bottom row, the same set reversed. */
export const TRUSTED_LOGOS_ROW_B: readonly TrustedLogo[] = [...TRUSTED_LOGOS_MAIN].reverse();
