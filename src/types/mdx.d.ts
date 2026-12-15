declare module "*.mdx" {
  import type { ComponentType } from "react";
  import type { MDXComponents } from "mdx/types";

  import type {
    WikiHeadingManifest,
    WikiPageMeta,
  } from "@/app/bloodsigil/wiki/_content/wiki-structure";

  /** Page identity, validated by the registry. */
  export const page: WikiPageMeta;

  /** Section list; the sidebar and the page's `<Section>` both read it. */
  export const headings: WikiHeadingManifest;

  const MDXContent: ComponentType<{ components?: MDXComponents }>;

  export default MDXContent;
}
