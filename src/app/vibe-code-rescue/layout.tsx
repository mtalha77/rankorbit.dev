import type { Metadata } from "next";
import { LandingShell } from "@/components/custom-software/landing-shell";
import "../custom-software-development/landing.css";

export const metadata: Metadata = {
  title: "RankOrbit — Vibe Code Rescue",
  description:
    "Your vibe-coded app is stuck. We audit, stabilize, and finish AI-scaffolded software so you can ship and own it.",
};

export default function VibeCodeRescueLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LandingShell bookPath="/vibe-code-rescue/book" className="antialiased">
      {children}
    </LandingShell>
  );
}
