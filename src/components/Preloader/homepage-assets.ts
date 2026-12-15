/**
 * Ready-gate for the first-visit loading screen on `/` only.
 * Waits for landing-page (homepage) images + hero — not other routes,
 * not the full document load, and not every image in the shell (marquees, etc.).
 */

import {
  FIGMA_IMAGES,
  HERO_VIDEO_SRC,
  INDUSTRY_IMAGES,
  INNOVATION_IMAGES,
  LOCAL_OPTIMIZED,
  TEAM_IMAGES,
} from "@/lib/media";

export const PRELOADER_MIN_MS = 1400;
export const PRELOADER_MAX_MS = 16000;

/**
 * Homepage `/` images only — never assets from /projects, /hire-developers, etc.
 */
export const PRELOADER_BLOCKING_IMAGES: readonly string[] = [
  // Hero social proof
  LOCAL_OPTIMIZED.avatar1,
  LOCAL_OPTIMIZED.avatar2,
  LOCAL_OPTIMIZED.avatar4,
  LOCAL_OPTIMIZED.avatar6,
  // Innovation
  INNOVATION_IMAGES.innovation,
  INNOVATION_IMAGES.technology,
  INNOVATION_IMAGES.development,
  INNOVATION_IMAGES.growth,
  // Industries
  INDUSTRY_IMAGES.healthcare,
  INDUSTRY_IMAGES["real-estate"],
  INDUSTRY_IMAGES.ecommerce,
  INDUSTRY_IMAGES.education,
  // Homepage Figma preview (3 featured cards)
  FIGMA_IMAGES.meddox,
  FIGMA_IMAGES.carl,
  FIGMA_IMAGES.raale,
  // Team
  TEAM_IMAGES["muhammad-talha"],
  TEAM_IMAGES["musa-raza"],
  TEAM_IMAGES["abdullah-akhtar"],
  TEAM_IMAGES["abdullah-sajjad"],
  TEAM_IMAGES["ahsan-imam"],
  TEAM_IMAGES["talha-arif"],
];

export const PRELOADER_HERO_VIDEO = HERO_VIDEO_SRC;

function preloadImage(src: string, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve();
      return;
    }
    const img = new Image();
    const done = () => {
      img.onload = null;
      img.onerror = null;
      resolve();
    };
    img.onload = done;
    img.onerror = done;
    signal?.addEventListener("abort", done, { once: true });
    img.src = src;
  });
}

function preloadVideo(
  src: string,
  readyEvent: "canplay" | "canplaythrough",
  signal?: AbortSignal,
): Promise<void> {
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve();
      return;
    }
    const video = document.createElement("video");
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("muted", "");

    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      video.removeEventListener(readyEvent, done);
      video.removeEventListener("error", done);
      resolve();
    };

    video.addEventListener(readyEvent, done, { once: true });
    video.addEventListener("error", done, { once: true });
    signal?.addEventListener("abort", done, { once: true });
    video.src = src;
    video.load();
  });
}

function waitForFonts(signal?: AbortSignal): Promise<void> {
  if (typeof document === "undefined" || !document.fonts?.ready) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve();
      return;
    }
    const done = () => resolve();
    signal?.addEventListener("abort", done, { once: true });
    void document.fonts.ready.then(done).catch(done);
  });
}

function isHeroVideoEl(video: HTMLVideoElement): boolean {
  const src = video.currentSrc || video.src || "";
  if (src.includes("hero_viyohl") || src.includes("hero.mp4")) return true;
  const source = video.querySelector("source");
  const sourceSrc = source?.src || "";
  return (
    sourceSrc.includes("hero_viyohl") || sourceSrc.includes("hero.mp4")
  );
}

/**
 * Wait for the real hero <video> on the landing page shell.
 */
function waitForShellHeroVideo(signal?: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    const started = performance.now();
    const maxWait = PRELOADER_MAX_MS;
    let listening: HTMLVideoElement | null = null;
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      if (listening) {
        listening.removeEventListener("canplaythrough", finish);
        listening.removeEventListener("error", finish);
        listening = null;
      }
      resolve();
    };

    const attach = (video: HTMLVideoElement) => {
      if (settled || listening === video) return;
      if (listening) {
        listening.removeEventListener("canplaythrough", finish);
        listening.removeEventListener("error", finish);
      }
      listening = video;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.setAttribute("preload", "auto");

      if (
        video.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA ||
        video.error != null
      ) {
        finish();
        return;
      }

      video.addEventListener("canplaythrough", finish, { once: true });
      video.addEventListener("error", finish, { once: true });
      try {
        video.load();
      } catch {
        /* ignore */
      }
    };

    const tick = () => {
      if (settled) return;
      if (signal?.aborted || performance.now() - started > maxWait) {
        finish();
        return;
      }

      const videos = Array.from(
        document.querySelectorAll<HTMLVideoElement>("#app-shell video"),
      );
      const hero = videos.find(isHeroVideoEl) ?? null;

      if (hero) attach(hero);

      window.setTimeout(tick, 100);
    };

    signal?.addEventListener("abort", finish, { once: true });
    tick();
  });
}

type WaitOptions = {
  onProgress?: (ratio: number) => void;
  signal?: AbortSignal;
};

/**
 * Landing page (`/`) only: fonts + hero video + homepage images.
 * Does not wait on other pages, window.load, or every shell image (logos, etc.).
 */
export async function waitForHomepageReady({
  onProgress,
  signal,
}: WaitOptions = {}): Promise<void> {
  const imageWeight = 0.4;
  const tasks: { weight: number; run: () => Promise<void> }[] = [
    { weight: 0.08, run: () => waitForFonts(signal) },
    {
      weight: 0.2,
      run: () => preloadVideo(PRELOADER_HERO_VIDEO, "canplaythrough", signal),
    },
    { weight: 0.32, run: () => waitForShellHeroVideo(signal) },
    ...PRELOADER_BLOCKING_IMAGES.map((src) => ({
      weight: imageWeight / PRELOADER_BLOCKING_IMAGES.length,
      run: () => preloadImage(src, signal),
    })),
  ];

  let completedWeight = 0;
  const report = () => onProgress?.(Math.min(1, completedWeight));

  report();

  await Promise.all(
    tasks.map(async (task) => {
      try {
        await task.run();
      } finally {
        completedWeight += task.weight;
        report();
      }
    }),
  );

  onProgress?.(1);
}
