import type { Metadata } from "next";
import { Footer } from "@/components/Footer/Footer";
import { ScopePage } from "@/components/ScopePage/ScopePage";

export const metadata: Metadata = {
  title: "Scope Your Product | Rank Orbit",
  description:
    "Configure product type, features, scale, and timeline. Get a recommended stack and book a call for a tailored proposal.",
};

export default function ScopeRoutePage() {
  return (
    <>
      <ScopePage />
      <Footer />
    </>
  );
}
