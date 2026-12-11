"use client";

import { type MouseEvent } from "react";

/**
 * Scrolls to an in-page anchor, respecting the visitor's motion preference.
 * Returns false when the anchor does not exist so callers can fall through.
 */
export function scrollToAnchor(
  event: MouseEvent<HTMLAnchorElement>,
  href: string,
): boolean {
  if (!href.startsWith("#")) return false;

  const target = document.getElementById(href.slice(1));
  if (!target) return false;

  event.preventDefault();

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
  target.focus({ preventScroll: true });

  window.history.replaceState(null, "", href);
  return true;
}
