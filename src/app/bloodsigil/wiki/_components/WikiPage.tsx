import { type ReactNode } from "react";

import { PageNav } from "@/app/bloodsigil/wiki/_components/PageNav";
import { SideTag } from "@/app/bloodsigil/wiki/_components/WikiSide";
import {
  type WikiAdjacentPages,
  type WikiPageMeta,
} from "@/app/bloodsigil/wiki/_content/wiki-structure";

interface WikiPageProps {
  page: WikiPageMeta;
  categoryTitle: string;
  adjacent: WikiAdjacentPages;
  children: ReactNode;
}

/**
 * Every wiki route is one of these: a category kicker, the page title, the
 * page body, then prev/next and the shared footer.
 */
export function WikiPage({
  page,
  categoryTitle,
  adjacent,
  children,
}: WikiPageProps) {
  // "Both sides" is the absence of a side here: shared pages carry only the
  // category kicker, so the badge always means something specific.
  const showSide = page.side !== "both";

  return (
    <article
      aria-labelledby={`${page.id}-heading`}
      className="min-w-0 space-y-12 px-5 pt-8 pb-16 sm:px-10 lg:pt-10 lg:pr-10 lg:pl-24"
    >
      <header>
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="font-special text-wiki-muted text-[11px] tracking-[4px] uppercase">
            {categoryTitle}
          </p>
          {showSide ? (
            <>
              <span
                aria-hidden="true"
                className="bg-wiki-muted/30 h-3 w-px shrink-0"
              />
              <SideTag side={page.side} />
            </>
          ) : null}
        </div>
        <h1
          id={`${page.id}-heading`}
          className="font-special text-wiki-gold mt-2.5 text-[27px] leading-tight tracking-[3px] uppercase sm:text-[32px]"
        >
          {page.title}
        </h1>
      </header>

      <div className="space-y-12">{children}</div>

      <PageNav adjacent={adjacent} />
    </article>
  );
}
