import { type ReactNode } from "react";

type CalloutVariant = "a" | "b" | "c";

interface CalloutProps {
  children: ReactNode;
  variant?: CalloutVariant;
}

export function Callout({ children, variant = "a" }: CalloutProps) {
  return (
    <div
      role="note"
      data-v={variant}
      className="edge-frame bg-wiki-panel/50 relative my-8 px-6 py-5 sm:px-9"
    >
      <span className="bg-wiki-warn text-wiki-bg font-special absolute -top-3.5 left-6 px-4 py-0.5 text-[11px] tracking-[4px] uppercase sm:left-7">
        WIP
      </span>
      <div className="relative max-w-[68ch] space-y-3 text-[14px] leading-relaxed text-[#f0e8d8]">
        {children}
      </div>
    </div>
  );
}
