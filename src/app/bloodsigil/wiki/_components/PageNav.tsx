import Link from "next/link";

import { type WikiAdjacentPages } from "@/app/bloodsigil/wiki/_content/wiki-structure";

interface PageNavProps {
  adjacent: WikiAdjacentPages;
}

const linkBase =
  "group focus-visible:outline-wiki-gold flex max-w-[46%] items-center gap-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-4";

const kicker =
  "font-jetbrains text-wiki-muted block text-[10px] tracking-[0.24em] uppercase transition-colors";

const title =
  "font-special text-wiki-parchment group-hover:text-wiki-gold block text-[15px] tracking-[1px] transition-colors";

export function PageNav({ adjacent }: PageNavProps) {
  const { prev, next } = adjacent;

  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Wiki pages"
      className="flex flex-wrap items-end justify-between gap-6"
    >
      {prev ? (
        <Link href={prev.href} className={linkBase} rel="prev">
          <span aria-hidden="true" className="text-wiki-muted text-[15px]">
            ←
          </span>
          <span className="min-w-0">
            <span className={kicker}>Previous</span>
            <span className={`${title} truncate`}>{prev.title}</span>
          </span>
        </Link>
      ) : (
        <span />
      )}

      {next ? (
        <Link
          href={next.href}
          className={`${linkBase} ml-auto text-right`}
          rel="next"
        >
          <span className="min-w-0">
            <span className={kicker}>Next</span>
            <span className={`${title} truncate`}>{next.title}</span>
          </span>
          <span aria-hidden="true" className="text-wiki-muted text-[15px]">
            →
          </span>
        </Link>
      ) : null}
    </nav>
  );
}
