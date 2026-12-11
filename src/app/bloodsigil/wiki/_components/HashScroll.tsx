"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const RETRY_DELAYS = [0, 120, 320];

/**
 * Restores `#anchor` links once the document has painted the target heading.
 * Depends on the pathname because App Router transitions to
 * `/wiki/weapons#weapons-ammo` keep the layout mounted, so a mount-only
 * effect would never fire again. Each attempt is repeated on a short timer as
 * well as an animation frame: the heading can arrive a few frames after
 * hydration on a slow first paint.
 */
export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    const timers: number[] = [];
    const frames: number[] = [];

    const scroll = () => {
      const target = document.getElementById(hash.slice(1));
      if (!target) return false;

      target.scrollIntoView({ block: "start" });
      return true;
    };

    for (const delay of RETRY_DELAYS) {
      timers.push(
        window.setTimeout(() => {
          if (scroll()) return;

          let attempts = 0;
          const retry = () => {
            if (scroll() || attempts >= 10) return;
            attempts += 1;
            frames.push(window.requestAnimationFrame(retry));
          };
          frames.push(window.requestAnimationFrame(retry));
        }, delay),
      );
    }

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      frames.forEach((frame) => window.cancelAnimationFrame(frame));
    };
  }, [pathname]);

  return null;
}
