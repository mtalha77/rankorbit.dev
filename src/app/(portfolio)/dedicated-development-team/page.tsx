import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { DedicatedDevelopmentTeamView } from "@/components/DedicatedTeam/DedicatedDevelopmentTeamView";

export const metadata: Metadata = {
  alternates: canonical("/dedicated-development-team"),
  title: "Dedicated Development Team for Startups | Rank Orbit Dev",
  description:
    "Hire a dedicated development team of senior engineers who join your standups, own features end to end and ship every sprint, with flexible capacity.",
};

export default function DedicatedDevelopmentTeamPage() {
  return <DedicatedDevelopmentTeamView />;
}
