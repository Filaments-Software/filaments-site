import type { MDXComponents } from "mdx/types";
import { type ReactNode } from "react";

import { Callout } from "@/app/bloodsigil/wiki/_components/Callout";
import { ComponentTable } from "@/app/bloodsigil/wiki/_components/ComponentTable";
import {
  Chip,
  CodeBlock,
  Key,
  MoreLink,
  Prose,
  SubLabel,
} from "@/app/bloodsigil/wiki/_components/Primitives";

interface ListProps {
  className?: string;
  children?: ReactNode;
}

const listBase =
  "text-wiki-body mt-5 max-w-[72ch] list-disc space-y-2 pl-5 text-sm";

/**
 * Components every wiki page can use without importing them: the inline marks
 * (`<Key>`, `<Chip>`, `<MoreLink>`), the wrappers the copy already uses, and
 * styled defaults for the markdown elements. Anything page-specific is
 * imported at the top of that page's `.mdx` file so this map stays small.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    Key,
    /** Inline code is a keycap: authors write `E`, not <Key>E</Key>. */
    code: ({ children }: { children?: ReactNode }) => <Key>{children}</Key>,
    Chip,
    MoreLink,
    Callout,
    CodeBlock,
    Prose,
    SubLabel,
    ComponentTable,
    /**
     * `**emphasis**` is the parchment highlight the copy already uses: colour,
     * not weight, so it renders as a span. Pass a `className` such as
     * `font-semibold` where the copy also wants the weight.
     */
    strong: ({
      className,
      children,
    }: {
      className?: string;
      children?: ReactNode;
    }) => (
      <span
        className={["text-wiki-parchment", className].filter(Boolean).join(" ")}
      >
        {children}
      </span>
    ),
    ul: ({ className, children }: ListProps) => (
      <ul className={className ?? listBase}>{children}</ul>
    ),
    /**
     * A list written as JSX (needed when something follows it in the same
     * section, since an indented block continues a markdown list item).
     */
    List: ({ className, children }: ListProps) => (
      <ul className={className ?? listBase}>{children}</ul>
    ),
    ol: ({ className, children }: ListProps) => (
      <ol className={className ?? `${listBase} list-decimal`}>{children}</ol>
    ),
    ...components,
  };
}
