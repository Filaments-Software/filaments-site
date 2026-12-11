"use client";

import { useEffect, useState } from "react";

/**
 * Tracks the heading currently at the top of the viewport.
 *
 * A rAF-throttled scroll listener is cheaper and steadier than
 * IntersectionObserver for ~30 headings, and it always resolves to the last
 * heading that has passed the offset instead of leaving a stale gap between
 * observed entries.
 */
export function useActiveHeading(ids: string[], offset = 120): string | null {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null);

  useEffect(() => {
    if (ids.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      let current: string | null = null;

      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;

        if (element.getBoundingClientRect().top - offset <= 0) {
          current = id;
        } else {
          break;
        }
      }

      setActiveId(current ?? ids[0] ?? null);
    };

    const onScroll = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [ids, offset]);

  return activeId;
}
