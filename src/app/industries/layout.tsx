import type { Metadata } from "next";
import { LandingShell } from "@/components/custom-software/landing-shell";
import "../custom-software-development/landing.css";
import "./brand.css";
import { IndustriesThemeBoot, industriesThemeScript } from "@/components/custom-software/industries-theme";

export const metadata: Metadata = {
  title: "Industries | Rank Orbit Dev",
  description:
    "Custom software for healthcare, platforms, coaches, marketplaces and hospitality. Planned, designed and built by one senior team.",
};

export default function IndustriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LandingShell bookPath="/industries/book" className="antialiased csd-brand">
      <script dangerouslySetInnerHTML={{ __html: industriesThemeScript }} />
      <IndustriesThemeBoot />
      {children}
    </LandingShell>
  );
}
