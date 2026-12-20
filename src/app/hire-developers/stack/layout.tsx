import type { Metadata } from "next";
import { NOINDEX } from "@/lib/seo/metadata";

/** A step of the hire-developers request form: kept out of search results. */
export const metadata: Metadata = {
  title: "Choose your stack | Hire Developers | Rank Orbit Dev",
  robots: NOINDEX,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
