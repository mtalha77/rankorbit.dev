import { PortfolioShell } from "@/components/PortfolioShell/PortfolioShell";

/**
 * Server layout so `/projects/[slug]` stays a proper App Router page
 * (avoids client-layout + stale cache 404s on dynamic segments).
 */
export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortfolioShell>{children}</PortfolioShell>;
}
