import Link from "next/link";

/**
 * Actions are smeared, not outlined. The old page drew a 1px red pill around
 * each one; the ink stain behind the label is the same mark the wiki puts
 * behind the page you are reading, so a button never grows a box.
 */
const ctaClass =
  "edge-ink font-jetbrains text-wiki-parchment focus-visible:outline-wiki-gold inline-flex items-center gap-2.5 rounded-sm px-4 py-2.5 text-[11.5px] tracking-[0.22em] uppercase transition focus-visible:outline-2 focus-visible:outline-offset-4";

interface CtaRowProps {
  className?: string;
}

export function CtaRow({ className }: CtaRowProps) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-3 ${className ?? ""}`}
    >
      <a
        href="https://sbox.game/fss/bloodsigil"
        target="_blank"
        rel="noopener noreferrer"
        data-edge="active"
        className={ctaClass}
      >
        Play Now
        <svg
          aria-hidden="true"
          focusable="false"
          className="h-3.5 w-3.5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </a>

      <a
        href="https://discord.gg/GXZsHu3KQF"
        target="_blank"
        rel="noopener noreferrer"
        data-edge="quiet"
        className={`${ctaClass} text-wiki-muted hover:text-wiki-parchment`}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          className="h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.02.06.03.09.02 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z" />
        </svg>
        Discord
      </a>

      <Link
        href="/bloodsigil/wiki"
        data-edge="quiet"
        className={`${ctaClass} text-wiki-muted hover:text-wiki-parchment`}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          className="h-4 w-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        Wiki
      </Link>
    </div>
  );
}
