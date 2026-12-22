import type { Metadata } from "next";
import { LandingShell } from "@/components/custom-software/landing-shell";
import "../custom-software-development/landing.css";
import "../industries/brand.css";
import { IndustriesThemeBoot, industriesThemeScript } from "@/components/custom-software/industries-theme";

export const metadata: Metadata = {
  title: "Vibe Code Rescue: Fix Your AI-Built App | Rank Orbit Dev",
  description:
    "Your vibe-coded app is stuck. We audit, stabilize, and finish AI-scaffolded software so you can ship and own it.",
};

export default function VibeCodeRescueLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LandingShell bookPath="/vibe-code-rescue/book" className="antialiased csd-brand">
      <script dangerouslySetInnerHTML={{ __html: industriesThemeScript }} />
      <IndustriesThemeBoot />
      {children}
    </LandingShell>
  );
}
