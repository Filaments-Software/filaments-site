import { type ReactNode } from "react";

export function SectionBand({ children }: { children: ReactNode }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
      {children}
    </section>
  );
}

/** The chapter break: one rule that dries out at both ends. */
export function RitualRule() {
  return (
    <div aria-hidden="true" className="mx-auto max-w-5xl px-4">
      <div className="edge-rule" />
    </div>
  );
}
