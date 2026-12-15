"use client";

import Link from "next/link";
import { type MouseEvent } from "react";

import { WikiIcon } from "@/app/bloodsigil/wiki/_components/WikiIcon";
import { wikiSideTextClass } from "@/app/bloodsigil/wiki/_components/WikiSide";
import { type WikiNavModel } from "@/app/bloodsigil/wiki/_content/wiki-structure";

interface WikiNavTreeProps {
  model: WikiNavModel;
  currentId: string | null;
  activeHeadingId: string | null;
  openId: string | null;
  onToggle: (sectionId: string) => void;
  onNavigate: () => void;
  onBookmarkClick: (event: MouseEvent<HTMLAnchorElement>, hash: string) => void;
}

/**
 * Categories → pages → the current page's bookmarks. The disclosure sits in a
 * left gutter so every chevron lines up in one column instead of floating at
 * the far edge of a wide sidebar; the bookmark list is the old "On this page"
 * rail, folded in here so the article keeps full width.
 */
export function WikiNavTree({
  model,
  currentId,
  activeHeadingId,
  openId,
  onToggle,
  onNavigate,
  onBookmarkClick,
}: WikiNavTreeProps) {
  return (
    <div className="space-y-5">
      {model.groups.map((group) => (
        <div key={group.key}>
          <p className="edge-label font-special text-wiki-muted mb-2 px-3 text-[11px] tracking-[4px] uppercase">
            {group.title}
          </p>

          <div className="space-y-2.5">
            {group.lanes.map((lane) => (
              <div key={lane.side}>
                {group.lanes.length > 1 && lane.side !== "both" ? (
                  <p
                    className={`font-jetbrains mb-1 flex items-center gap-2 px-3 text-[10px] tracking-[0.22em] uppercase ${wikiSideTextClass(lane.side)}`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-3 shrink-0 bg-current opacity-60"
                    />
                    {lane.title}
                  </p>
                ) : null}

                <ul>
                  {lane.pages.map((section) => {
                    const isCurrent = section.id === currentId;
                    const isOpen = openId === section.id;
                    const panelId = `wiki-nav-${section.id}`;
                    const headings = section.headings;

                    return (
                      <li key={section.id}>
                        <div className="flex items-center">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            aria-label={`${isOpen ? "Hide" : "Show"} ${section.title} sections`}
                            onClick={() => onToggle(section.id)}
                            className="text-wiki-muted hover:bg-wiki-red/10 hover:text-wiki-parchment focus-visible:outline-wiki-gold shrink-0 rounded-sm p-1.5 transition focus-visible:outline-2 focus-visible:outline-offset-1"
                          >
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 24 24"
                              className={`h-3 w-3 transition-transform duration-200 ${
                                isOpen ? "" : "-rotate-90"
                              }`}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2.2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </button>

                          <Link
                            href={section.href}
                            aria-current={isCurrent ? "page" : undefined}
                            onClick={onNavigate}
                            className={`group focus-visible:outline-wiki-gold font-special flex min-w-0 flex-1 items-center rounded-sm px-2 py-2 text-[15px] tracking-[1px] transition focus-visible:outline-2 focus-visible:outline-offset-1 ${
                              isCurrent
                                ? "text-wiki-gold"
                                : "hover:text-wiki-parchment text-[#c8b8b8]"
                            }`}
                          >
                            <span
                              className="edge-ink inline-flex min-w-0 items-center gap-3"
                              data-edge={isCurrent ? "active" : undefined}
                            >
                              <WikiIcon
                                name={section.icon}
                                className={`h-4 w-4 shrink-0 ${
                                  isCurrent
                                    ? "text-wiki-gold"
                                    : "text-wiki-muted group-hover:text-wiki-red-bright"
                                }`}
                              />
                              <span className="truncate">{section.title}</span>
                            </span>
                          </Link>
                        </div>

                        {isOpen ? (
                          <ul
                            id={panelId}
                            className="mt-1 mb-2.5 space-y-0.5 pl-[3.75rem]"
                          >
                            {headings.map((heading) => {
                              const isActive =
                                isCurrent && activeHeadingId === heading.id;

                              return (
                                <li key={heading.id}>
                                  <Link
                                    href={`${section.href}#${heading.id}`}
                                    aria-current={
                                      isActive ? "location" : undefined
                                    }
                                    onClick={(event) =>
                                      onBookmarkClick(event, `#${heading.id}`)
                                    }
                                    className={`focus-visible:outline-wiki-gold block rounded-sm py-1 text-[13px] transition focus-visible:outline-2 focus-visible:outline-offset-1 ${
                                      isActive
                                        ? "text-wiki-gold"
                                        : "text-wiki-muted hover:text-wiki-parchment"
                                    }`}
                                  >
                                    <span
                                      className="edge-ink edge-ink--rail inline-block"
                                      data-edge={
                                        isActive ? "active" : undefined
                                      }
                                    >
                                      {heading.title}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
