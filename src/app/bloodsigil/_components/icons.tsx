/**
 * The six hand-drawn marks on the landing page, moved here unchanged. They are
 * the page's only literal artwork, so their paths and colours are untouched;
 * only the outer box is parametrised.
 */

interface MarkProps {
  className?: string;
}

export function RuinsMark({ className }: MarkProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M3 21h18M5 21V9l4-5v4l3-3v6l4-4v3l3-2v11"
        className="text-red-400"
      />
      <path d="M9 21v-4h3v4" className="text-red-400" />
      <path d="M7 12h1M14 14h1M11 10h1" className="text-red-300/60" />
      <path
        d="M2 8l1.5 1M22 6l-1.5 1.5M17 3l-.5 1.5"
        className="text-red-500/40"
      />
    </svg>
  );
}

export function SigilRuneMark({ className }: MarkProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" className="text-red-400" />
      <circle cx="12" cy="12" r="5" className="text-red-400" />
      <path d="M12 3v4M12 17v4" className="text-red-400" />
      <path d="M3 12h4M17 12h4" className="text-red-400" />
      <path
        d="M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8"
        className="text-red-300/60"
      />
      <path
        d="M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"
        className="text-red-300/60"
      />
    </svg>
  );
}

export function WardenMark({ className }: MarkProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M7 12V9a5 5 0 0110 0v3a3 3 0 01-1 2.2V16H8v-1.8A3 3 0 017 12z"
        stroke="#f87171"
        strokeWidth="1.5"
        fill="#ef4444"
        fillOpacity="0.1"
      />
      <circle cx="10" cy="10" r="1.2" fill="#ef4444" opacity="0.7" />
      <circle cx="14" cy="10" r="1.2" fill="#ef4444" opacity="0.7" />
      <path
        d="M9.5 16v1.5M12 16v2M14.5 16v1.5"
        stroke="#f87171"
        strokeWidth="1"
        opacity="0.6"
      />
    </svg>
  );
}

export function BloodsigilMark({ className }: MarkProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M12 3l5 4v7l-5 5-5-5V7z"
        stroke="#ef4444"
        strokeWidth="1.5"
        fill="#ef4444"
        fillOpacity="0.15"
      />
      <path
        d="M12 3v16M7 7l5 3.5 5-3.5M7 14l5-3.5 5 3.5"
        stroke="#f87171"
        strokeWidth="0.75"
        opacity="0.4"
      />
      <circle cx="8" cy="8" r="1.5" fill="#dc2626" opacity="0.5" />
      <circle cx="16" cy="10" r="1.2" fill="#dc2626" opacity="0.4" />
      <ellipse cx="9" cy="13" rx="1" ry="1.4" fill="#b91c1c" opacity="0.45" />
      <circle cx="15" cy="14" r="0.8" fill="#dc2626" opacity="0.35" />
      <path
        d="M9 19c0 1.5-.3 2.5-.5 3"
        stroke="#dc2626"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <circle cx="8.5" cy="22.5" r="0.6" fill="#dc2626" opacity="0.7" />
      <path
        d="M14 18.5c0 1 .2 1.8.3 2.2"
        stroke="#dc2626"
        strokeWidth="1"
        opacity="0.5"
      />
      <circle cx="14.3" cy="21" r="0.5" fill="#dc2626" opacity="0.55" />
      <path
        d="M11 19.5c0 .8 0 1.2-.1 1.6"
        stroke="#b91c1c"
        strokeWidth="0.8"
        opacity="0.4"
      />
      <circle cx="12" cy="11" r="1.8" fill="#ef4444" opacity="0.35" />
      <circle cx="12" cy="11" r="0.8" fill="#fca5a5" opacity="0.6" />
    </svg>
  );
}

export function ArcaneMark({ className }: MarkProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M12 1v3M12 20v3M1 12h3M20 12h3"
        stroke="#67e8f9"
        strokeWidth="1"
        opacity="0.4"
      />
      <path
        d="M4.2 4.2l2 2M17.8 17.8l2 2M4.2 19.8l2-2M17.8 6.2l2-2"
        stroke="#67e8f9"
        strokeWidth="0.75"
        opacity="0.3"
      />
      <path
        d="M12 3l5 4v7l-5 5-5-5V7z"
        stroke="#22d3ee"
        strokeWidth="1.5"
        fill="#22d3ee"
        fillOpacity="0.12"
      />
      <path
        d="M12 3v16M7 7l5 3 5-3M7 14l5-4 5 4"
        stroke="#67e8f9"
        strokeWidth="0.75"
        opacity="0.5"
      />
      <circle cx="12" cy="11" r="1.5" fill="#22d3ee" opacity="0.6" />
    </svg>
  );
}

export function CorruptedMark({ className }: MarkProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="2.5" fill="#991b1b" opacity="0.3" />
      <circle cx="12" cy="12" r="1.2" fill="#f87171" opacity="0.6" />
      <path
        d="M12 12l-4-6M12 12l5-4M12 12l4 5M12 12l-5 5M12 12l0-8M12 12l-6 1"
        stroke="#dc2626"
        strokeWidth="0.5"
        opacity="0.35"
      />
      <path
        d="M11 2l2 0 .5 2.5-1.5 1-1.5-1z"
        stroke="#991b1b"
        strokeWidth="1"
        fill="#7f1d1d"
        fillOpacity="0.4"
      />
      <path
        d="M16.5 5.5l2 1.5-.5 2.5-2 .5z"
        stroke="#991b1b"
        strokeWidth="1"
        fill="#7f1d1d"
        fillOpacity="0.35"
      />
      <path
        d="M5.5 7l2-1.5 .5 2-2 1.5z"
        stroke="#991b1b"
        strokeWidth="1"
        fill="#7f1d1d"
        fillOpacity="0.35"
      />
      <path
        d="M17 14l2 .5-.5 2.5-2.5.5-.5-2z"
        stroke="#991b1b"
        strokeWidth="1"
        fill="#7f1d1d"
        fillOpacity="0.3"
      />
      <path
        d="M5 14l1.5 2.5 2-.5-.5-2.5-2-.5z"
        stroke="#991b1b"
        strokeWidth="1"
        fill="#7f1d1d"
        fillOpacity="0.3"
      />
      <path
        d="M10 19l2 2.5 2-2.5-1-2h-2z"
        stroke="#991b1b"
        strokeWidth="1"
        fill="#7f1d1d"
        fillOpacity="0.4"
      />
    </svg>
  );
}
