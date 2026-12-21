import path from "node:path";
import type { NextConfig } from "next";

const projectRoot = path.resolve(__dirname);

const nextConfig: NextConfig = {
  // A lockfile in the home folder was making Turbopack treat ~ as the app root,
  // which breaks next/font/google (`@vercel/turbopack-next/internal/font/google/font`).
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
  // Allow dev HMR /_next/* when opening the site via LAN IP (e.g. phone or another PC).
  // See: https://nextjs.org/docs/app/api-reference/config/next-config-js/allowedDevOrigins
  allowedDevOrigins: ["192.168.100.194", "192.168.*.*"],
  // Next.js 16 defaults to qualities: [75] only — other values fall back to 75.
  images: {
    qualities: [75, 85, 90, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dlctskgzf/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      // Scramble was removed from the portfolio (Dec 2026); keep the old URLs working.
      { source: "/projects/scramble", destination: "/projects", permanent: true },
      { source: "/custom-software-development/work/scramble", destination: "/projects", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/ro-hero-section.mp4",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
