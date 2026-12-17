import type { Metadata } from "next";
import { LandingShell } from "@/components/custom-software/landing-shell";
import "./landing.css";

export const metadata: Metadata = {
  title: "Custom software development | Rank Orbit Dev",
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
