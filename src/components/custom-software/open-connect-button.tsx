"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useOptionalHireConnect } from "@/components/custom-software/hire-connect-provider";
import { useScopeForm } from "@/components/custom-software/scope-form";

/** Opens the hire connect modal on hire pages, otherwise the CSD scope form. */
export function OpenConnectButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const openScope = useScopeForm();
  const openHire = useOptionalHireConnect();

  function onClick() {
    if (pathname.startsWith("/hire-developers") && openHire) {
      openHire();
      return;
    }
    openScope();
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}
