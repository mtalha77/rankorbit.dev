import type { Metadata } from "next";
import { DedicatedDevelopmentTeamView } from "@/components/DedicatedTeam/DedicatedDevelopmentTeamView";

export const metadata: Metadata = {
  title: "Dedicated Development Team | RankOrbit",
  description:
    "Hire a dedicated development team to build, ship, and scale your product with RankOrbit — senior engineers, clear ownership, flexible capacity.",
};

export default function DedicatedDevelopmentTeamPage() {
  return <DedicatedDevelopmentTeamView />;
}
