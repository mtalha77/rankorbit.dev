#!/usr/bin/env node
/**
 * Visual guard: proves an SEO change did not move the design.
 * Screenshots key pages on production and on a preview at desktop and mobile
 * widths and fails when the pixel difference exceeds the threshold.
 *
 *   npm i --no-save playwright pixelmatch pngjs && npx playwright install chromium
 *   node scripts/seo/visual-diff.mjs --before https://rankorbit.dev --after https://preview.vercel.app
 *
 * Screenshots and diff images are written to ./visual-diff/ for review.
 * Optional env: VERCEL_BYPASS (deployment-protection bypass secret).
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, arr) => {
    if (cur.startsWith("--")) acc.push([cur.slice(2), arr[i + 1]]);
    return acc;
  }, []),
);
const BEFORE = args.before?.replace(/\/+$/, "");
const AFTER = args.after?.replace(/\/+$/, "");
const THRESHOLD = Number(args.threshold ?? 0.005); // 0.5% of pixels
if (!BEFORE || !AFTER) {
  console.error("Usage: --before <url> --after <url> [--threshold 0.005]");
  process.exit(2);
}

const PAGES = [
  "/", "/custom-software-development", "/mvp-development", "/dedicated-development-team",
  "/models", "/projects", "/about", "/blog", "/contact", "/scope",
  "/next-js-development", "/react-native-development", "/python-development",
  "/projects/teledental", "/industries",
];
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

const outDir = path.resolve("visual-diff");
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const failures = [];

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: "reduce",
    extraHTTPHeaders: process.env.VERCEL_BYPASS
      ? { "x-vercel-protection-bypass": process.env.VERCEL_BYPASS }
      : {},
  });
  for (const pagePath of PAGES) {
    const shots = [];
    for (const base of [BEFORE, AFTER]) {
      const page = await context.newPage();
      await page.goto(`${base}${pagePath}`, { waitUntil: "networkidle", timeout: 60000 });
      // Freeze animations, videos and carets so only real changes show.
      await page.addStyleTag({
        content: "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important} video{visibility:hidden!important}",
      });
      await page.waitForTimeout(1500);
      shots.push(PNG.sync.read(await page.screenshot({ fullPage: false })));
      await page.close();
    }
    const [a, b] = shots;
    const width = Math.min(a.width, b.width);
    const height = Math.min(a.height, b.height);
    const crop = (img) => {
      const out = new PNG({ width, height });
      PNG.bitblt(img, out, 0, 0, width, height, 0, 0);
      return out;
    };
    const diff = new PNG({ width, height });
    const changed = pixelmatch(crop(a).data, crop(b).data, diff.data, width, height, { threshold: 0.1 });
    const ratio = changed / (width * height);
    const slug = `${vp.name}${pagePath.replace(/\//g, "_") || "_home"}`;
    fs.writeFileSync(path.join(outDir, `${slug}-diff.png`), PNG.sync.write(diff));
    const line = `${vp.name.padEnd(8)} ${pagePath.padEnd(32)} ${(ratio * 100).toFixed(2)}% changed`;
    console.log(line);
    if (ratio > THRESHOLD) failures.push(line);
  }
  await context.close();
}
await browser.close();

if (failures.length) {
  console.log(`\nVisual change above ${(THRESHOLD * 100).toFixed(1)}%:\n  ${failures.join("\n  ")}`);
  process.exit(1);
}
console.log("\nNo visual change detected.");
