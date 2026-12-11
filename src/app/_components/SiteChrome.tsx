"use client";

import { usePathname } from "next/navigation";
import { type ReactNode } from "react";

const FOOTERLESS_ROOTS = ["/bloodsigil/wiki"];

interface SiteChromeProps {
  footer: ReactNode;
}

/** The wiki runs edge to edge, so the marketing footer is not part of it. */
export function SiteChrome({ footer }: SiteChromeProps) {
  const pathname = usePathname() ?? "";

  const footerless = FOOTERLESS_ROOTS.some(
    (root) => pathname === root || pathname.startsWith(`${root}/`),
  );

  if (footerless) return null;

  return <>{footer}</>;
}
