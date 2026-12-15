import { type ReactNode } from "react";

import { SubHeading } from "@/app/bloodsigil/wiki/_components/Primitives";
import { type WikiResolvedHeadings } from "@/app/bloodsigil/wiki/_content/wiki-structure";

export interface SectionProps {
  /** Key in the page's exported `headings` map. */
  of: string;
  children?: ReactNode;
}

/**
 * The page's `<Section of="…">` heading. Built per page so it can resolve the
 * title from that page's own manifest, which is what keeps the sidebar and the
 * article reading from one list.
 */
export function makeSection(pageId: string, headings: WikiResolvedHeadings) {
  function Section({ of, children }: SectionProps) {
    const heading = headings[of];

    if (!heading) {
      throw new Error(
        `Unknown section "${of}" in the ${pageId} page. Add it to that page's headings export.`,
      );
    }

    return (
      <SubHeading id={heading.id} title={heading.title}>
        {children}
      </SubHeading>
    );
  }

  Section.displayName = `Section(${pageId})`;

  return Section;
}
