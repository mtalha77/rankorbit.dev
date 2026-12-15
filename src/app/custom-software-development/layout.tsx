import type { Metadata } from "next";
import { LandingShell } from "@/components/custom-software/landing-shell";
import "./landing.css";

export const metadata: Metadata = {
  title: "RankOrbit — Custom software development",
  description:
    "Go from idea to live software in weeks. Custom apps, SaaS platforms and enterprise software.",
};

export default function CustomSoftwareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LandingShell bookPath="/custom-software-development/book" className="antialiased">
      {children}
    </LandingShell>
  );
}
