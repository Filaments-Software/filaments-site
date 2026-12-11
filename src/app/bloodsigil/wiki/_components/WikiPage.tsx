import { type ReactNode } from "react";

import { PageNav } from "@/app/bloodsigil/wiki/_components/PageNav";
import {
  type WikiSectionDefinition,
  wikiCategoryTitle,
} from "@/app/bloodsigil/wiki/_content/wiki-structure";

interface WikiPageProps {
  section: WikiSectionDefinition;
  children: ReactNode;
}

/**
 * Every wiki route is one of these: a category kicker, the page title, the
 * page body, then prev/next and the shared footer.
 */
export function WikiPage({ section, children }: WikiPageProps) {
  return (
    <article
      aria-labelledby={`${section.id}-heading`}
      className="min-w-0 space-y-12 px-5 pt-8 pb-16 sm:px-10 lg:pt-10 lg:pr-10 lg:pl-24"
    >
      <header>
        <p className="font-special text-wiki-muted text-[11px] tracking-[4px] uppercase">
          {wikiCategoryTitle(section.category)}
        </p>
        <h1
          id={`${section.id}-heading`}
          className="font-special text-wiki-gold mt-2.5 text-[27px] leading-tight tracking-[3px] uppercase sm:text-[32px]"
        >
          {section.title}
        </h1>
      </header>

      <div className="space-y-12">{children}</div>

      <PageNav sectionId={section.id} />
    </article>
  );
}
