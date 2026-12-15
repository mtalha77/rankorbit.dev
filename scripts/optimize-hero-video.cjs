/**
 * Produces a web-friendly hero MP4 (H.264 + faststart, no audio) from the source asset.
 * Run: npm run optimize:hero-video
 */
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const ffmpegStatic = require("ffmpeg-static");

const root = path.join(__dirname, "..");
const output = path.join(root, "public", "ro-hero-section.mp4");
const input =
  [path.join(root, "public", "hero-source.mp4"), path.join(root, "public", "RO - Hero Section.mp4")].find((p) =>
    fs.existsSync(p),
  );

if (!input) {
  console.error("Missing source video. Add one of:");
  console.error("  public/hero-source.mp4");
  console.error("  public/RO - Hero Section.mp4");
  process.exit(1);
}

const ffmpeg = ffmpegStatic;
if (!ffmpeg) {
  console.error("ffmpeg-static did not resolve a binary.");
  process.exit(1);
}

const args = [
  "-hide_banner",
  "-y",
  "-i",
  input,
  "-an",
  "-vf",
  "scale='min(1920,iw)':-2",
  "-c:v",
  "libx264",
  "-pix_fmt",
  "yuv420p",
  "-crf",
  "28",
  "-preset",
  "veryfast",
  "-movflags",
  "+faststart",
  output,
];

console.log("Encoding hero video (this may take a few minutes)…");
const result = spawnSync(ffmpeg, args, { stdio: "inherit" });
if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

const inBytes = fs.statSync(input).size;
const outBytes = fs.statSync(output).size;
console.log(
  `Done. ${path.basename(input)} ${(inBytes / 1e6).toFixed(1)} MB → ${path.basename(output)} ${(outBytes / 1e6).toFixed(1)} MB`,
);
