#!/usr/bin/env node
/**
 * SEO gate. Crawls every URL in the sitemap of a running site and fails if
 * any page would hurt search visibility.
 *
 *   node scripts/seo/check.mjs --base https://preview-url.vercel.app
 *   node scripts/seo/check.mjs --base http://localhost:3000 --expect-host https://rankorbit.dev
 *
 * Errors (exit 1): non-200 or redirecting sitemap URL, missing/duplicate title,
 * missing description, not exactly one H1, missing or wrong canonical,
 * noindex on a sitemap page, invalid JSON-LD, self-serving review markup,
 * broken internal link.
 * URL rules (errors): uppercase letters, underscores, spaces or encoded
 * characters, query strings or fragments, double or edge hyphens, file
 * extensions. URL warnings: a segment longer than 60 characters, more than
 * 3 folder levels.
 * Warnings: title/description length, images without alt text.
 *
 * Optional env: VERCEL_BYPASS (Vercel deployment-protection bypass secret).
 */
const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, arr) => {
    if (cur.startsWith("--")) acc.push([cur.slice(2), arr[i + 1]]);
    return acc;
  }, []),
);
const BASE = (args.base || "http://localhost:3000").replace(/\/+$/, "");
const EXPECT_HOST = (args["expect-host"] || BASE).replace(/\/+$/, "");
const headers = process.env.VERCEL_BYPASS
  ? { "x-vercel-protection-bypass": process.env.VERCEL_BYPASS, "x-vercel-set-bypass-cookie": "true" }
  : {};

const errors = [];
const warnings = [];
const err = (url, msg) => errors.push(`${url}  ${msg}`);
const warn = (url, msg) => warnings.push(`${url}  ${msg}`);

async function get(url) {
  const res = await fetch(url, { redirect: "manual", headers });
  return { status: res.status, location: res.headers.get("location"), text: res.ok ? await res.text() : "" };
}

const strip = (h) => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const attr = (tag, name) => tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, "i"))?.[1];
const decode = (s) => s?.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");

function toLocal(url) {
  // Sitemap holds production URLs; test them against the base under check.
  return url.replace(EXPECT_HOST, BASE);
}

const sitemap = await get(`${BASE}/sitemap.xml`);
if (sitemap.status !== 200) {
  console.error(`sitemap.xml returned ${sitemap.status}`);
  process.exit(1);
}
const urls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (urls.length === 0) err(`${BASE}/sitemap.xml`, "sitemap has no URLs");

const robots = await get(`${BASE}/robots.txt`);
if (robots.status !== 200 || !/Sitemap:\s*\S+/i.test(robots.text)) err(`${BASE}/robots.txt`, "missing or has no Sitemap line");

function checkUrlShape(url) {
  let u;
  try {
    u = new URL(url);
  } catch {
    return err(url, "invalid URL");
  }
  const path = u.pathname;
  if (u.search || u.hash) err(url, "query string or fragment in an indexable URL");
  if (/[A-Z]/.test(path)) err(url, "uppercase letters in URL (use lowercase)");
  if (path.includes("_")) err(url, "underscore in URL (use hyphens)");
  if (/%[0-9A-F]{2}|\s/i.test(path)) err(url, "spaces or encoded characters in URL");
  if (/--|\/-|-\/|-$/.test(path)) err(url, "double or leading/trailing hyphen in URL");
  if (/\.(html?|php|aspx?)$/i.test(path)) err(url, "file extension in URL");
  const segments = path.split("/").filter(Boolean);
  if (segments.length > 3) warn(url, `${segments.length} folder levels (keep it 3 or fewer)`);
  for (const seg of segments) if (seg.length > 60) warn(url, `long URL segment (${seg.length} chars): ${seg}`);
}

const titles = new Map();
const descriptions = new Map();
const internalLinks = new Set();

for (const prodUrl of urls) {
  if (!prodUrl.startsWith(EXPECT_HOST)) err(prodUrl, `sitemap URL is not on ${EXPECT_HOST}`);
  if (prodUrl !== EXPECT_HOST && prodUrl.endsWith("/")) err(prodUrl, "trailing slash in sitemap URL");
  checkUrlShape(prodUrl);
  const url = toLocal(prodUrl);
  const page = await get(url);
  if (page.status !== 200) {
    err(prodUrl, `status ${page.status}${page.location ? ` -> ${page.location}` : ""}`);
    continue;
  }
  const html = page.text;
  const head = html.split(/<\/head>/i)[0];

  const title = decode(strip(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || ""));
  if (!title) err(prodUrl, "missing <title>");
  else {
    if (title.length < 25 || title.length > 65) warn(prodUrl, `title length ${title.length}: "${title}"`);
    titles.set(title, [...(titles.get(title) || []), prodUrl]);
  }

  const descTag = head.match(/<meta[^>]+name="description"[^>]*>/i)?.[0];
  const desc = decode(descTag ? attr(descTag, "content") : "");
  if (!desc) err(prodUrl, "missing meta description");
  else {
    if (desc.length < 70 || desc.length > 165) warn(prodUrl, `description length ${desc.length}`);
    descriptions.set(desc, [...(descriptions.get(desc) || []), prodUrl]);
  }

  const canonTag = head.match(/<link[^>]+rel="canonical"[^>]*>/i)?.[0];
  const canon = canonTag ? attr(canonTag, "href") : null;
  if (!canon) err(prodUrl, "missing canonical");
  else if (canon.replace(/\/+$/, "") !== prodUrl.replace(/\/+$/, "")) err(prodUrl, `canonical points to ${canon}`);

  const robotsTag = head.match(/<meta[^>]+name="robots"[^>]*>/i)?.[0];
  if (robotsTag && /noindex/i.test(attr(robotsTag, "content") || "")) err(prodUrl, "noindex on a sitemap URL");

  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) err(prodUrl, `${h1Count} <h1> elements (expected 1)`);

  for (const m of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const json = JSON.parse(m[1]);
      const text = JSON.stringify(json);
      if (/"@type":"(AggregateRating|Review)"/.test(text)) err(prodUrl, "self-published AggregateRating/Review markup");
    } catch {
      err(prodUrl, "invalid JSON-LD");
    }
  }

  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  const noAlt = imgs.filter((t) => !/\balt="[^"]+"/i.test(t) && !/aria-hidden="true"/i.test(t)).length;
  if (noAlt > 0) warn(prodUrl, `${noAlt} image(s) without alt text`);

  for (const m of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/gi)) {
    if (!m[1].startsWith("//")) internalLinks.add(m[1]);
  }
}

for (const [t, list] of titles) if (list.length > 1) err(list.join(", "), `duplicate title "${t}"`);
for (const [d, list] of descriptions) if (list.length > 1) err(list.join(", "), "duplicate meta description");

for (const path of internalLinks) {
  if (path.startsWith("/_next") || path.startsWith("/api")) continue;
  const res = await get(`${BASE}${path}`);
  if (res.status >= 400) err(`${BASE}${path}`, `broken internal link (${res.status})`);
}

console.log(`Checked ${urls.length} sitemap URLs and ${internalLinks.size} internal links on ${BASE}`);
if (warnings.length) console.log(`\nWarnings (${warnings.length}):\n  ${warnings.join("\n  ")}`);
if (errors.length) {
  console.log(`\nErrors (${errors.length}):\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log("\nSEO checks passed.");
