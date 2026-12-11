import { type PropsWithChildren } from "react";

import { HashScroll } from "@/app/bloodsigil/wiki/_components/HashScroll";
import { WikiNav } from "@/app/bloodsigil/wiki/_components/WikiNav";

// Type, background and selection come from src/app/bloodsigil/layout.tsx.
export default function WikiLayout({ children }: PropsWithChildren) {
  return (
    <>
      <HashScroll />
      <div className="flex">
        <WikiNav />
        <div className="min-w-0 flex-1 pt-14 lg:pt-0">{children}</div>
      </div>
    </>
  );
}
