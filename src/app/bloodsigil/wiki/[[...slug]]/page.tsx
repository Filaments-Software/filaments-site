import { notFound } from "next/navigation";

import { makeSection } from "@/app/bloodsigil/wiki/_components/mdx/Section";
import { WikiPage } from "@/app/bloodsigil/wiki/_components/WikiPage";
import {
  wikiAdjacentPages,
  wikiPageBySlug,
  wikiPages,
} from "@/app/bloodsigil/wiki/_content/wiki-pages";
import { wikiCategoryTitle } from "@/app/bloodsigil/wiki/_content/wiki-structure";

interface WikiRouteProps {
  params: Promise<{ slug?: string[] }>;
}

/** One route for every wiki page; the page files carry their own meta. */
export function generateStaticParams(): { slug: string[] }[] {
  return wikiPages.map((entry) => ({
    slug: entry.meta.slug ? [entry.meta.slug] : [],
  }));
}

export async function generateMetadata({ params }: WikiRouteProps) {
  const { slug } = await params;
  const entry = wikiPageBySlug(slug?.join("/") ?? "");

  if (!entry) return {};

  return {
    title: `${entry.meta.title} | Bloodsigil Wiki | Filaments`,
    description: entry.meta.description,
  };
}

export default async function WikiRoute({ params }: WikiRouteProps) {
  const { slug } = await params;
  const entry = wikiPageBySlug(slug?.join("/") ?? "");

  if (!entry) notFound();

  const Section = makeSection(entry.meta.id, entry.headings);
  const Content = entry.Content;

  return (
    <WikiPage
      page={entry.meta}
      categoryTitle={wikiCategoryTitle(entry.meta.category)}
      adjacent={wikiAdjacentPages(entry.meta.id)}
    >
      <Content components={{ Section }} />
    </WikiPage>
  );
}
