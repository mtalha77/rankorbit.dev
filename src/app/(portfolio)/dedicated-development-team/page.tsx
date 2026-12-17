import type { Metadata } from "next";
import { canonical } from "@/lib/seo/metadata";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema, organizationSchema, serviceSchema } from "@/lib/seo/schema";
import { DedicatedDevelopmentTeamView } from "@/components/DedicatedTeam/DedicatedDevelopmentTeamView";

export const metadata: Metadata = {
  alternates: canonical("/dedicated-development-team"),
  title: "Dedicated Development Team for Startups | Rank Orbit Dev",
  description:
    "Hire a dedicated development team of senior engineers who join your standups, own features end to end and ship every sprint, with flexible capacity.",
};

const schemas = [
  organizationSchema(),
  serviceSchema({
    name: "Dedicated development team",
    serviceType: "Dedicated software development team",
    description: "Hire a dedicated development team of senior engineers who join your standups, own features end to end and ship every sprint, with flexible capacity.",
    path: "/dedicated-development-team",
  }),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Dedicated development team", path: "/dedicated-development-team" },
  ]),
];

export default function DedicatedDevelopmentTeamPage() {
  return (
    <>
      <JsonLd data={schemas} />
      <DedicatedDevelopmentTeamView />
    </>
  );
}
