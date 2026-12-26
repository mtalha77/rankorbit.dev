/**
 * Remote media URLs (Cloudinary) + local optimized fallbacks.
 * Delivery URLs include f_auto,q_auto + width so browsers get smaller derivatives.
 */

const CLOUDINARY_UPLOAD = /\/(image|video)\/upload\//;

/** Insert Cloudinary transforms after `/image|video/upload/`. */
export function withCloudinaryTransforms(
  url: string,
  transforms: string,
): string {
  if (!transforms || !CLOUDINARY_UPLOAD.test(url)) return url;
  if (url.includes(`/upload/${transforms}/`)) return url;
  return url.replace(CLOUDINARY_UPLOAD, `/$1/upload/${transforms}/`);
}

function img(url: string, width: number): string {
  return withCloudinaryTransforms(url, `f_auto,q_auto,c_limit,w_${width}`);
}

function vid(url: string, width = 1280): string {
  return withCloudinaryTransforms(
    url,
    `f_auto,q_auto:eco,c_limit,w_${width}`,
  );
}

export const HERO_VIDEO_SRC = vid(
  "https://res.cloudinary.com/dlctskgzf/video/upload/v1795194080/hero_viyohl.mp4",
  1600,
);

/** Same hero video at phone width, so phones download a much smaller file. */
export const HERO_VIDEO_SRC_MOBILE = vid(
  "https://res.cloudinary.com/dlctskgzf/video/upload/v1795194080/hero_viyohl.mp4",
  720,
);

/**
 * First frame of the hero video as an image. Shown while the video loads, so
 * the hero paints at once instead of waiting for the video download.
 */
export const HERO_VIDEO_POSTER = withCloudinaryTransforms(
  "https://res.cloudinary.com/dlctskgzf/video/upload/v1795194080/hero_viyohl.jpg",
  "f_auto,q_auto,c_limit,w_1280,so_0",
);
export const HERO_VIDEO_POSTER_MOBILE = withCloudinaryTransforms(
  "https://res.cloudinary.com/dlctskgzf/video/upload/v1795194080/hero_viyohl.jpg",
  "f_auto,q_auto,c_limit,w_720,so_0",
);

export const SECOND_VIDEO_SRC = vid(
  "https://res.cloudinary.com/dlctskgzf/video/upload/v1795194974/2nd_video_kmqoqm.mp4",
  1280,
);

export const CTA_VIDEO_SRC = vid(
  "https://res.cloudinary.com/dlctskgzf/video/upload/v1795194962/CTA_ao6hzw.mp4",
  1280,
);

/** Industry we served section images */
export const INDUSTRY_IMAGES = {
  healthcare: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195876/teledental_kdhith.png",
    1400,
  ),
  "real-estate": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195868/weroof_a8blgi.jpg",
    1400,
  ),
  ecommerce: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795209218/boxypack_bpsr2l.png",
    1400,
  ),
  education: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195968/villagerithm_ykfr02.png",
    1400,
  ),
} as const;

/** Innovation section word images (small on-screen) */
export const INNOVATION_IMAGES = {
  innovation: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795194341/innovation_etk3t7.png",
    480,
  ),
  technology: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795194351/technology_ebg05f.png",
    480,
  ),
  development: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795194349/development_dj0t3b.png",
    480,
  ),
  growth: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795194340/growth_keosfb.png",
    480,
  ),
} as const;

/** Trusted-by marquee logos */
export const TRUSTED_LOGO_IMAGES = {
  wordpress: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195104/wordpress-logo-wordpress-icon-transparent-free-png_hy8sx3.webp",
    360,
  ),
  woocommerce: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195102/WooCommerce-Logo.wine_ci0m2n.png",
    360,
  ),
  shopify: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195100/pngwing.com_j3rbyn.png",
    360,
  ),
  semrush: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195097/pngwing.com_11_u9ql2m.png",
    360,
  ),
  gsc: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195095/pngwing.com_10_g9uzy1.png",
    360,
  ),
  salesforce: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195093/pngwing.com_9_z8tgcr.png",
    360,
  ),
  hubspot: "/logos/hubspot.webp",
  tiktok: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195089/pngwing.com_7_u33oqx.png",
    360,
  ),
  meta: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195087/pngwing.com_6_vjcvol.png",
    360,
  ),
  "google-ads": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195085/pngwing.com_5_b2lsyk.png",
    360,
  ),
  wix: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195082/pngwing.com_4_hscjqy.png",
    360,
  ),
  godaddy: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195080/pngwing.com_3_dyv3ab.png",
    360,
  ),
  webflow: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195077/pngwing.com_2_xzkboj.png",
    360,
  ),
  "tiktok-alt": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195073/pngwing.com_1_elxdgi.png",
    360,
  ),
  microsoft: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195071/pngegg_erwcd2.png",
    360,
  ),
  ahrefs: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195069/pngegg_1_frwddc.png",
    360,
  ),
  highlevel: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795195066/highlevel-logo_bxmme4.png",
    360,
  ),
} as const;

/** Team portraits */
export const TEAM_IMAGES = {
  "muhammad-talha": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1796143626/Talha_bhai_mbxxue.png",
    640,
  ),
  "abdullah-akhtar": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1796141897/member1_yq8iwv.png",
    640,
  ),
  "ahsan-imam": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1796141897/member2_rgqn1h.png",
    640,
  ),
  "musa-raza": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1796141898/member3_sxrrqx.png",
    640,
  ),
  "abdullah-sajjad": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1796141898/member4_zbls96.png",
    640,
  ),
  "talha-arif": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1796141895/member5_iap8d6.png",
    640,
  ),
} as const;

/** Figma showcase thumbnails */
export const FIGMA_IMAGES = {
  meddox: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795194220/meddox_u7yp1m.png",
    900,
  ),
  carl: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795194219/carl_xn4xsu.png",
    900,
  ),
  raale: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795194221/raale_yyor9k.png",
    900,
  ),
  "glam-repair": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795194224/glam-repair_h0c3si.png",
    900,
  ),
  "we-roof": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795194223/we-roof_zfpq67.png",
    900,
  ),
  "erg-re-vamp": img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795194219/erg-re-vamp_uaiqpl.png",
    900,
  ),
  village: img(
    "https://res.cloudinary.com/dlctskgzf/image/upload/v1795194222/village_s3ybjc.png",
    900,
  ),
} as const;

/** Local optimized homepage assets (WebP). */
export const LOCAL_OPTIMIZED = {
  videoPoster: "/video-section-poster.webp",
  ctaPoster: "/insta.webp",
  avatar1: "/custom-software/avatars/avatar-1.webp",
  avatar2: "/custom-software/avatars/avatar-2.webp",
  avatar4: "/custom-software/avatars/avatar-4.webp",
  avatar6: "/custom-software/avatars/avatar-6.webp",
  hubspot: "/logos/hubspot.webp",
} as const;
