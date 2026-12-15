import type { ReactNode } from "react";
import { BookShell } from "@/components/booking/book-shell";
import "../custom-software-development/landing.css";

export default function BookLayout({ children }: { children: ReactNode }) {
  return <BookShell>{children}</BookShell>;
}
