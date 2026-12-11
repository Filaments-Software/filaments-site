export type WikiIconName =
  | "book"
  | "flow"
  | "fire"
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

const WIKI_BASE = "/bloodsigil/wiki";

/** The first page of the wiki owns the bare path. */
export function wikiHref(slug: string): string {
  return slug ? `${WIKI_BASE}/${slug}` : WIKI_BASE;
}

export interface WikiSectionDefinition {
  id: string;
  slug: string;
  href: string;
  title: string;
  category: WikiCategoryKey;
  icon: WikiIconName;
  headings: Record<string, WikiHeadingRef>;
}

/**
 * Single source of truth for pages, categories and heading anchors. The page
 * routes, the sidebar accordion, the prev/next strip and the section
 * components all read from here so ids and hrefs can never drift apart.
 */
export const wikiSections = {
  howToPlay: {
    id: "how-to-play",
    slug: "",
    href: wikiHref(""),
    title: "How to Play",
    category: "gettingStarted",
    icon: "book",
    headings: {
      objective: { id: "how-to-play-objective", title: "Objective" },
      controls: { id: "how-to-play-controls", title: "Controls & Actions" },
      currency: { id: "how-to-play-currency", title: "Currency System" },
      bloodArmor: { id: "how-to-play-blood-armor", title: "Blood Armor" },
    },
  },
  gameFlow: {
    id: "game-flow",
    slug: "game-flow",
    href: wikiHref("game-flow"),
    title: "Game Flow & Rounds",
    category: "gameSystems",
    icon: "flow",
    headings: {
      preparation: { id: "game-flow-preparation", title: "Preparation" },
      waves: { id: "game-flow-waves", title: "Waves 1–5" },
      finalWave: { id: "game-flow-final-wave", title: "The Final Wave" },
      ending: { id: "game-flow-ending", title: "Ending" },
      mapProgression: {
        id: "game-flow-map-progression",
        title: "Map Progression",
      },
      zombieConversion: {
        id: "game-flow-zombie-conversion",
        title: "Zombie Conversion",
      },
      replay: { id: "game-flow-replay", title: "Replay System" },
    },
  },
  weapons: {
    id: "weapons",
    slug: "weapons",
    href: wikiHref("weapons"),
    title: "Weapons & Combat",
    category: "gameSystems",
    icon: "fire",
    headings: {
      slots: { id: "weapons-slots", title: "Weapon Slots" },
      combat: { id: "weapons-combat", title: "Combat Overview" },
      ammo: { id: "weapons-ammo", title: "Ammo Types" },
      deployables: { id: "weapons-deployables", title: "Deployables" },
    },
  },
  barricading: {
    id: "barricading",
    slug: "barricading",
    href: wikiHref("barricading"),
    title: "Barricading",
    category: "gameSystems",
    icon: "bricks",
    headings: {
      buildables: { id: "barricading-buildables", title: "Buildable Objects" },
      nails: { id: "barricading-nail-system", title: "Nail System" },
      health: {
        id: "barricading-health-destruction",
        title: "Health & Destruction",
      },
      phasing: { id: "barricading-phasing", title: "Phasing" },
    },
  },
  mapMaking: {
    id: "map-making",
    slug: "map-making",
    href: wikiHref("map-making"),
    title: "Map Making Guide",
    category: "forMappers",
    icon: "map",
    headings: {
      required: { id: "map-making-required", title: "Required Components" },
      optional: { id: "map-making-optional", title: "Optional Components" },
      testing: { id: "map-making-testing", title: "Testing Your Map" },
      tips: { id: "map-making-tips", title: "Design Tips" },
    },
  },
  componentReference: {
    id: "component-reference",
    slug: "component-reference",
    href: wikiHref("component-reference"),
    title: "Component Reference",
    category: "forMappers",
    icon: "cube",
    headings: {
      spawnPoints: {
        id: "component-reference-spawn-points",
        title: "Spawn Points",
      },
      buildables: { id: "component-reference-buildables", title: "Buildables" },
      worldObjects: {
        id: "component-reference-world-objects",
        title: "World Objects",
      },
    },
  },
} as const satisfies Record<string, WikiSectionDefinition>;

export const wikiSectionOrder = [
  "howToPlay",
  "gameFlow",
  "weapons",
  "barricading",
  "mapMaking",
  "componentReference",
] as const;

export const wikiOrderedSections: WikiSectionDefinition[] =
  wikiSectionOrder.map((key) => wikiSections[key]);

export interface WikiNavGroup {
  key: WikiCategoryKey;
  title: string;
  sections: WikiSectionDefinition[];
}

/** Sidebar groups are derived, so a new section only has to declare a category. */
export const wikiNavGroups: WikiNavGroup[] = wikiCategories.map(
  (category): WikiNavGroup => ({
    key: category.key,
    title: category.title,
    sections: wikiOrderedSections.filter(
      (section) => section.category === category.key,
    ),
  }),
);

export function wikiPageHeadings(
  section: WikiSectionDefinition,
): WikiHeadingRef[] {
  return Object.values(section.headings);
}

export function wikiCategoryTitle(category: WikiCategoryKey): string {
  return (
    wikiCategories.find((entry) => entry.key === category)?.title ?? "Wiki"
  );
}

/** Matches `/bloodsigil/wiki/weapons/` and `/bloodsigil/wiki/weapons?x`. */
export function wikiSectionByPathname(
  pathname: string,
): WikiSectionDefinition | null {
  const clean = pathname.split(/[?#]/)[0]?.replace(/\/+$/, "") ?? "";

  if (clean === WIKI_BASE) return wikiSections.howToPlay;

  if (!clean.startsWith(`${WIKI_BASE}/`)) return null;

  const slug = clean.slice(WIKI_BASE.length + 1);

  return wikiOrderedSections.find((section) => section.slug === slug) ?? null;
}

export interface WikiAdjacentPages {
  prev: WikiSectionDefinition | null;
  next: WikiSectionDefinition | null;
}

export function wikiAdjacent(sectionId: string): WikiAdjacentPages {
  const index = wikiOrderedSections.findIndex(
    (section) => section.id === sectionId,
  );

  return {
    prev: index > 0 ? (wikiOrderedSections[index - 1] ?? null) : null,
    next:
      index >= 0 && index < wikiOrderedSections.length - 1
        ? (wikiOrderedSections[index + 1] ?? null)
        : null,
  };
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
