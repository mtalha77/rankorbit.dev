import type { Metadata } from "next";
import { AdminScrollRoot } from "@/components/admin/AdminScrollRoot";

export const metadata: Metadata = {
  title: "Admin | Rank Orbit",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminScrollRoot>{children}</AdminScrollRoot>;
}
