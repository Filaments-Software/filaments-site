import { type ComponentType } from "react";
import { type MDXComponents } from "mdx/types";

import Barricading, {
  headings as barricadingHeadings,
  page as barricadingPage,
} from "@/app/bloodsigil/wiki/_content/pages/barricading.mdx";
import ComponentReference, {
  headings as componentReferenceHeadings,
  page as componentReferencePage,
} from "@/app/bloodsigil/wiki/_content/pages/component-reference.mdx";
import GameFlow, {
  headings as gameFlowHeadings,
  page as gameFlowPage,
} from "@/app/bloodsigil/wiki/_content/pages/game-flow.mdx";
import HowToPlay, {
  headings as howToPlayHeadings,
  page as howToPlayPage,
} from "@/app/bloodsigil/wiki/_content/pages/how-to-play.mdx";
import MapMaking, {
  headings as mapMakingHeadings,
  page as mapMakingPage,
} from "@/app/bloodsigil/wiki/_content/pages/map-making.mdx";
import StatusEffects, {
  headings as statusEffectsHeadings,
  page as statusEffectsPage,
} from "@/app/bloodsigil/wiki/_content/pages/status-effects.mdx";
import Weapons, {
  headings as weaponsHeadings,
  page as weaponsPage,
} from "@/app/bloodsigil/wiki/_content/pages/weapons.mdx";
import ZombieArchetypes, {
  headings as zombieArchetypesHeadings,
  page as zombieArchetypesPage,
} from "@/app/bloodsigil/wiki/_content/pages/zombie-archetypes.mdx";

import { resolveHeadings } from "@/app/bloodsigil/wiki/_content/wiki-headings";
import {
  type WikiAdjacentPages,
  type WikiHeadingManifest,
  type WikiNavGroup,
  type WikiNavModel,
  type WikiNavPage,
  type WikiPageMeta,
  type WikiResolvedHeadings,
  type WikiSide,
  wikiCategories,
  wikiHref,
  wikiSideMeta,
  wikiSideOrder,
} from "@/app/bloodsigil/wiki/_content/wiki-structure";

export interface WikiPageEntry {
  meta: WikiPageMeta;
  href: string;
  /** Resolved once, shared by the page body and the sidebar. */
  headings: WikiResolvedHeadings;
  Content: ComponentType<{ components?: MDXComponents }>;
}

interface PageModule {
  page: WikiPageMeta;
  headings: WikiHeadingManifest;
  Content: ComponentType<{ components?: MDXComponents }>;
}

const categories = new Set<string>(wikiCategories.map((entry) => entry.key));
const sides = new Set<string>(wikiSideOrder);

/** Fails the build on a typo instead of quietly dropping the page. */
function validate(meta: WikiPageMeta, file: string): WikiPageMeta {
  const missing = (["id", "title", "description"] as const).filter(
    (key) => !meta[key],
  );
  if (missing.length > 0) {
    throw new Error(`wiki page ${file} is missing: ${missing.join(", ")}`);
  }
  if (typeof meta.slug !== "string") {
    throw new Error(`wiki page ${file} is missing: slug`);
  }
  if (!categories.has(meta.category)) {
    throw new Error(`wiki page ${file} has an unknown category`);
  }
  if (!sides.has(meta.side)) {
    throw new Error(`wiki page ${file} has an unknown side`);
  }
  return meta;
}

function toEntry(module: PageModule, file: string): WikiPageEntry {
  const meta = validate(module.page, file);

  return {
    meta,
    href: wikiHref(meta.slug),
    headings: resolveHeadings(meta.id, module.headings),
    Content: module.Content,
  };
}

/** Reading order. The first page owns the bare wiki path. */
export const wikiPages: WikiPageEntry[] = [
  toEntry(
    {
      page: howToPlayPage,
      headings: howToPlayHeadings,
      Content: HowToPlay,
    },
    "how-to-play.mdx",
  ),
  toEntry(
    { page: gameFlowPage, headings: gameFlowHeadings, Content: GameFlow },
    "game-flow.mdx",
  ),
  toEntry(
    { page: weaponsPage, headings: weaponsHeadings, Content: Weapons },
    "weapons.mdx",
  ),
  toEntry(
    {
      page: statusEffectsPage,
      headings: statusEffectsHeadings,
      Content: StatusEffects,
    },
    "status-effects.mdx",
  ),
  toEntry(
    {
      page: barricadingPage,
      headings: barricadingHeadings,
      Content: Barricading,
    },
    "barricading.mdx",
  ),
  toEntry(
    {
      page: zombieArchetypesPage,
      headings: zombieArchetypesHeadings,
      Content: ZombieArchetypes,
    },
    "zombie-archetypes.mdx",
  ),
  toEntry(
    { page: mapMakingPage, headings: mapMakingHeadings, Content: MapMaking },
    "map-making.mdx",
  ),
  toEntry(
    {
      page: componentReferencePage,
      headings: componentReferenceHeadings,
      Content: ComponentReference,
    },
    "component-reference.mdx",
  ),
];

export function wikiPageBySlug(slug: string): WikiPageEntry | null {
  return wikiPages.find((entry) => entry.meta.slug === slug) ?? null;
}

export function wikiAdjacentPages(sectionId: string): WikiAdjacentPages {
  const index = wikiPages.findIndex((entry) => entry.meta.id === sectionId);
  const toNav = (entry: WikiPageEntry | undefined): WikiNavPage | null =>
    entry
      ? {
          id: entry.meta.id,
          title: entry.meta.title,
          href: entry.href,
          side: entry.meta.side,
          icon: entry.meta.icon,
          headings: Object.values(entry.headings),
        }
      : null;

  return {
    prev: index > 0 ? toNav(wikiPages[index - 1]) : null,
    next:
      index >= 0 && index < wikiPages.length - 1
        ? toNav(wikiPages[index + 1])
        : null,
  };
}

/** Serialisable, so the client sidebar never imports the page content. */
export const wikiNavModel: WikiNavModel = (() => {
  const pages: WikiNavPage[] = wikiPages.map((entry) => ({
    id: entry.meta.id,
    title: entry.meta.title,
    href: entry.href,
    side: entry.meta.side,
    icon: entry.meta.icon,
    headings: Object.values(entry.headings),
  }));

  const groups: WikiNavGroup[] = wikiCategories.map((category) => ({
    key: category.key,
    title: category.title,
    lanes: wikiSideOrder
      .map((side) => ({
        side,
        title: wikiSideMeta[side].navTitle,
        pages: pages.filter(
          (page) =>
            wikiPages.find((entry) => entry.meta.id === page.id)?.meta
              .category === category.key && page.side === side,
        ),
      }))
      .filter((lane) => lane.pages.length > 0),
  }));

  return { groups, pages };
})();

export type { WikiSide };
