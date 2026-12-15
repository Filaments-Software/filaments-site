"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type MouseEvent, useEffect, useMemo, useRef, useState } from "react";

import { scrollToAnchor } from "@/app/bloodsigil/wiki/_components/scroll-to-anchor";
import { useActiveHeading } from "@/app/bloodsigil/wiki/_components/use-active-heading";
import { WikiIcon } from "@/app/bloodsigil/wiki/_components/WikiIcon";
import { WikiNavTree } from "@/app/bloodsigil/wiki/_components/WikiNavTree";
import {
  type WikiNavModel,
  wikiElsewhere,
  wikiPageByPathname,
} from "@/app/bloodsigil/wiki/_content/wiki-structure";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface WikiNavProps {
  /** Pages, categories and headings, built on the server from the page files. */
  model: WikiNavModel;
  /** `Dec. 12th 2026`, resolved from the wiki's own history on the server. */
  lastEdited: string | null;
}

export function WikiNav({ model, lastEdited }: WikiNavProps) {
  const pathname = usePathname() ?? "";
  const current = wikiPageByPathname(model, pathname);
  const currentId = current?.id ?? null;

  // The expanded page follows the route unless the reader has opened another
  // one; storing the pathname the choice was made on makes that a pure
  // derivation instead of an effect.
  const [expanded, setExpanded] = useState<{
    pathname: string;
    id: string | null;
  } | null>(null);
  const openId = expanded?.pathname === pathname ? expanded.id : currentId;

  const [drawerOpen, setDrawerOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const headingIds = useMemo(
    () => (current ? current.headings.map((heading) => heading.id) : []),
    [current],
  );
  const activeHeadingId = useActiveHeading(headingIds);

  useEffect(() => {
    if (!drawerOpen) return;

    const trigger = triggerRef.current;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.getClientRects().length > 0);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (!first || !last) return;

      if (!panel.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [drawerOpen]);

  const handleToggle = (sectionId: string) => {
    setExpanded({
      pathname,
      id: openId === sectionId ? null : sectionId,
    });
  };

  const handleBookmarkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    hash: string,
  ) => {
    scrollToAnchor(event, hash);
    setDrawerOpen(false);
  };

  const mobileLabel = current?.title ?? "Bloodsigil Wiki";

  return (
    <>
      <aside className="edge-seam sticky top-0 hidden h-[100dvh] w-[300px] shrink-0 flex-col self-start lg:flex xl:w-[380px]">
        <div className="px-6 pt-7 xl:px-8">
          <Link
            href="/bloodsigil"
            aria-label="Bloodsigil"
            className="focus-visible:outline-wiki-gold flex w-fit items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Image
              src="/images/bloodsigil/Bloodsigil-logo.png"
              alt="Bloodsigil"
              width={857}
              height={304}
              priority
              className="h-auto w-[124px]"
            />
            <span className="font-special text-wiki-parchment text-[16px] tracking-[3px] uppercase">
              Wiki
            </span>
          </Link>
        </div>

        <nav
          aria-label="Wiki pages"
          className="mt-6 min-h-0 flex-1 [scrollbar-width:thin] [scrollbar-color:var(--color-wiki-line)_transparent] overflow-y-auto px-3 pb-6 xl:px-4"
        >
          <WikiNavTree
            model={model}
            currentId={currentId}
            activeHeadingId={activeHeadingId}
            openId={openId}
            onToggle={handleToggle}
            onNavigate={() => setDrawerOpen(false)}
            onBookmarkClick={handleBookmarkClick}
          />
        </nav>

        <div className="shrink-0 px-6 pt-4 pb-6 xl:px-8">
          <div aria-hidden="true" className="edge-rule -mx-6 mb-4 xl:-mx-8" />
          <NavFooter lastEdited={lastEdited} />
        </div>
      </aside>

      <div className="bg-wiki-panel/95 edge-bar fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-3 px-4 backdrop-blur-sm lg:hidden">
        <button
          ref={triggerRef}
          type="button"
          aria-label="Open navigation"
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen(true)}
          className="text-wiki-gold hover:bg-wiki-red/10 hover:text-wiki-parchment focus-visible:outline-wiki-gold rounded-sm p-2 transition focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
          >
            <path d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
          </svg>
        </button>
        <Link
          href="/bloodsigil"
          className="focus-visible:outline-wiki-gold flex min-w-0 items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Image
            src="/images/bloodsigil/wiki/bloodsigil-mark.webp"
            alt=""
            width={360}
            height={478}
            className="h-7 w-auto shrink-0"
          />
          <span className="font-special text-wiki-parchment truncate text-[11px] tracking-[3px] uppercase">
            {mobileLabel}
          </span>
        </Link>
      </div>

      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close navigation"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/70 backdrop-blur-sm"
          />
          <div
            ref={panelRef}
            id="wiki-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Wiki navigation"
            className="bg-wiki-panel edge-seam edge-seam--overlay absolute inset-y-0 left-0 flex w-[min(88vw,340px)] flex-col shadow-2xl"
          >
            <div className="edge-bar flex items-center justify-between px-5 py-4">
              <Image
                src="/images/bloodsigil/Bloodsigil-logo.png"
                alt="Bloodsigil"
                width={857}
                height={304}
                className="h-auto w-[124px]"
              />
              <button
                ref={closeRef}
                type="button"
                aria-label="Close navigation"
                onClick={() => setDrawerOpen(false)}
                className="text-wiki-muted hover:bg-wiki-red/10 hover:text-wiki-parchment focus-visible:outline-wiki-gold rounded-sm p-2 transition focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                >
                  <path d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav
              aria-label="Wiki pages"
              className="min-h-0 flex-1 [scrollbar-width:thin] [scrollbar-color:var(--color-wiki-line)_transparent] overflow-y-auto px-3 py-4"
            >
              <WikiNavTree
                model={model}
                currentId={currentId}
                activeHeadingId={activeHeadingId}
                openId={openId}
                onToggle={handleToggle}
                onNavigate={() => setDrawerOpen(false)}
                onBookmarkClick={handleBookmarkClick}
              />
            </nav>

            <div className="shrink-0 px-5 pt-3 pb-5">
              <div aria-hidden="true" className="edge-rule -mx-5 mb-4" />
              <NavFooter lastEdited={lastEdited} />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function NavFooter({ lastEdited }: { lastEdited: string | null }) {
  return (
    <>
      {lastEdited ? (
        <p className="text-wiki-muted text-[11.5px] leading-relaxed italic">
          Last edited: {lastEdited}
        </p>
      ) : null}

      <p className="text-wiki-muted text-[11.5px] leading-relaxed italic">
        Spotted an error or something missing? Tell us on Discord and we will
        fix it.
      </p>

      <Link
        href="/"
        className="focus-visible:outline-wiki-gold mt-4 flex w-fit items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <Image
          src="/images/filaments-logo.png"
          alt=""
          width={409}
          height={422}
          className="h-6 w-6 shrink-0"
        />
        <span className="font-montserrat bg-gradient-to-b from-[#46c0de] to-[#568ce4] bg-clip-text text-[15px] font-extrabold tracking-tight text-transparent">
          Filaments
        </span>
      </Link>

      <ElsewhereLinks className="mt-3.5" />
    </>
  );
}

interface ElsewhereLinksProps {
  className?: string;
}

function ElsewhereLinks({ className }: ElsewhereLinksProps) {
  return (
    <nav
      aria-label="Elsewhere"
      className={`flex flex-wrap gap-2 ${className ?? ""}`}
    >
      {wikiElsewhere.map((item) => (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          data-edge="quiet"
          className="edge-ink text-wiki-muted hover:text-wiki-parchment focus-visible:outline-wiki-gold inline-flex items-center gap-2 rounded-sm px-2.5 py-1.5 transition focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <WikiIcon
            name={item.icon}
            className="text-wiki-red-bright/70 h-3.5 w-3.5 shrink-0 transition-colors"
          />
          <span className="font-special text-[12px] tracking-[0.5px]">
            {item.label}
          </span>
        </a>
      ))}
    </nav>
  );
}
