/**
 * Preloader runs on the working/preview site only — never on main production.
 *
 * - Vercel production (`main` deploy): off
 * - Vercel preview (2nd / working branch): on
 * - Local `npm run dev`: on
 *
 * Override anytime with NEXT_PUBLIC_ENABLE_PRELOADER=true|false
 */
export function isPreloaderEnabled(): boolean {
  const override = process.env.NEXT_PUBLIC_ENABLE_PRELOADER;
  if (override === "true") return true;
  if (override === "false") return false;
  return process.env.VERCEL_ENV !== "production";
}
