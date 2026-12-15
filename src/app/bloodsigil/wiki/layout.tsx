import { type PropsWithChildren } from "react";

import { HashScroll } from "@/app/bloodsigil/wiki/_components/HashScroll";
import { WikiNav } from "@/app/bloodsigil/wiki/_components/WikiNav";
import { WikiNotice } from "@/app/bloodsigil/wiki/_components/WikiNotice";
import { wikiNavModel } from "@/app/bloodsigil/wiki/_content/wiki-pages";
import { getWikiLastEdited } from "@/app/bloodsigil/wiki/_content/wiki-last-edited";

// Type, background and selection come from src/app/bloodsigil/layout.tsx.
export default function WikiLayout({ children }: PropsWithChildren) {
  const lastEdited = getWikiLastEdited();

  return (
    <>
      <HashScroll />
      {/* pt clears the fixed bar the sidebar shows below lg. The notice lives
          inside the content column so it stops pushing the shell down. */}
      <div className="flex pt-14 lg:pt-0">
        <WikiNav model={wikiNavModel} lastEdited={lastEdited} />
        <div className="min-w-0 flex-1">
          <WikiNotice />
          {children}
        </div>
      </div>
    </>
  );
}
