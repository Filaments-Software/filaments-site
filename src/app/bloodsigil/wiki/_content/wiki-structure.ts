export type WikiIconName =
  | "book"
  | "flow"
  | "sparkles"
  | "fire"
  | "skull"
  | "bricks"
  | "map"
  | "cube"
  | "arrow-left"
  | "home"
  | "play"
  | "discord";

export interface WikiHeadingRef {
  id: string;
  title: string;
}

/**
 * What a page file declares about itself. Every MDX page exports one of these
 * as `page`, and the registry validates it so a typo fails loudly instead of
 * quietly dropping a page out of the sidebar.
 */
export interface WikiPageMeta {
  id: string;
  /** Route segment; empty for the page that owns the bare wiki path. */
  slug: string;
  title: string;
  category: WikiCategoryKey;
  side: WikiSide;
  icon: WikiIconName;
  /** Metadata description, not shown in the page body. */
  description: string;
}

/**
 * A page's section list. A plain string is the heading title and the anchor is
 * derived (`<page id>-<key>`); the object form exists for the handful of
 * anchors that predate that rule.
 */
export type WikiHeadingManifest = Record<
  string,
  string | { title: string; id?: string }
>;

/** A manifest resolved to the id and title the sidebar and page both use. */
export type WikiResolvedHeadings = Record<string, WikiHeadingRef>;

export const wikiCategoryKeys = [
  "gettingStarted",
  "gameSystems",
  "forMappers",
] as const;

export type WikiCategoryKey = (typeof wikiCategoryKeys)[number];

export const wikiCategories = [
  { key: "gettingStarted", title: "Getting Started" },
  { key: "gameSystems", title: "Game Systems" },
  { key: "forMappers", title: "For Mappers" },
] as const satisfies readonly { key: WikiCategoryKey; title: string }[];

/**
 * Which side of the round a page belongs to. This is classification only: it
 * labels the page and orders the sidebar, and says nothing about a page whose
 * copy covers both sides anyway (Barricading still explains how the undead
 * break a barricade).
 */
export const wikiSideOrder = ["both", "humans", "zombies"] as const;

export type WikiSide = (typeof wikiSideOrder)[number];

export interface WikiSideMeta {
  /** Lane label in the sidebar. */
  navTitle: string;
  /** Badge in the page header. */
  pageTitle: string;
}

export const wikiSideMeta: Record<WikiSide, WikiSideMeta> = {
  both: { navTitle: "Both Sides", pageTitle: "Both Sides" },
  humans: { navTitle: "Humans", pageTitle: "Human Systems" },
  zombies: { navTitle: "The Undead", pageTitle: "Undead Systems" },
};

const WIKI_BASE = "/bloodsigil/wiki";

/** The first page of the wiki owns the bare path. */
export function wikiHref(slug: string): string {
  return slug ? `${WIKI_BASE}/${slug}` : WIKI_BASE;
}

/**
 * The sidebar model. It is built on the server from the page files and handed
 * to the client nav as plain props, which keeps the page content itself out of
 * the client bundle.
 */
export interface WikiNavPage {
  id: string;
  title: string;
  href: string;
  side: WikiSide;
  icon: WikiIconName;
  headings: WikiHeadingRef[];
}

export interface WikiNavLane {
  side: WikiSide;
  title: string;
  pages: WikiNavPage[];
}

export interface WikiNavGroup {
  key: WikiCategoryKey;
  title: string;
  lanes: WikiNavLane[];
}

export interface WikiNavModel {
  groups: WikiNavGroup[];
  /** Every page in reading order, for pathname matching and prev/next. */
  pages: WikiNavPage[];
}

export interface WikiAdjacentPages {
  prev: WikiNavPage | null;
  next: WikiNavPage | null;
}

export function wikiCategoryTitle(category: WikiCategoryKey): string {
  return (
    wikiCategories.find((entry) => entry.key === category)?.title ?? "Wiki"
  );
}

/** Matches `/bloodsigil/wiki/weapons/` and `/bloodsigil/wiki/weapons?x`. */
export function wikiPageByPathname(
  model: WikiNavModel,
  pathname: string,
): WikiNavPage | null {
  const clean = pathname.split(/[?#]/)[0]?.replace(/\/+$/, "") ?? "";

  if (clean === WIKI_BASE) return model.pages[0] ?? null;

  if (!clean.startsWith(`${WIKI_BASE}/`)) return null;

  const slug = clean.slice(WIKI_BASE.length + 1);

  return (
    model.pages.find((page) => page.href === `${WIKI_BASE}/${slug}`) ?? null
  );
}

/**
 * Off-wiki destinations. These live next to the Filaments lockup at the foot
 * of the sidebar. Bloodsigil and Filaments are covered by the two logos, so
 * only the external platforms are listed here.
 */
export interface WikiElsewhereLink {
  label: string;
  href: string;
  icon: WikiIconName;
}

export const wikiElsewhere: WikiElsewhereLink[] = [
  {
    label: "Play on s&box",
    href: "https://sbox.game/fss/bloodsigil",
    icon: "play",
  },
  {
    label: "Discord",
    href: "https://discord.gg/GXZsHu3KQF",
    icon: "discord",
  },
];
