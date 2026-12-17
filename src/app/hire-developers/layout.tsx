import type { Metadata } from "next";
import { HireConnectProvider } from "@/components/custom-software/hire-connect-provider";
import { HireLeadProvider } from "@/components/custom-software/hire-lead-provider";
import { LandingShell } from "@/components/custom-software/landing-shell";
import "./landing.css";

export const metadata: Metadata = {
  title: "Hire developers | Rank Orbit Dev",
  description:
    "Go from idea to live software in weeks. Custom apps, SaaS platforms and enterprise software.",
};

export default function HireDevelopersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LandingShell bookPath="/hire-developers/book" className="antialiased">
      <HireLeadProvider>
        <HireConnectProvider>{children}</HireConnectProvider>
      </HireLeadProvider>
    </LandingShell>
  );
}
