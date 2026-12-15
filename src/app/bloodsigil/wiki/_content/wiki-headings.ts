import {
  type WikiHeadingManifest,
  type WikiResolvedHeadings,
} from "@/app/bloodsigil/wiki/_content/wiki-structure";

/** `spawnPoints` → `spawn-points`, so anchors read like the existing ones. */
function toKebab(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase();
}

/**
 * Turns a page's `headings` export into the id/title pairs the sidebar and the
 * page body share. The anchor is derived from the page id and the manifest key,
 * so the two can never disagree; the object form is the escape hatch for the
 * anchors that predate the rule.
 */
export function resolveHeadings(
  pageId: string,
  manifest: WikiHeadingManifest,
): WikiResolvedHeadings {
  const resolved: WikiResolvedHeadings = {};

  for (const [key, value] of Object.entries(manifest)) {
    if (typeof value === "string") {
      resolved[key] = { id: `${pageId}-${toKebab(key)}`, title: value };
      continue;
    }

    resolved[key] = {
      id: value.id ?? `${pageId}-${toKebab(key)}`,
      title: value.title,
    };
  }

  return resolved;
}
