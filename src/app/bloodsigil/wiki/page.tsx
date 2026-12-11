import { HowToPlaySection } from "@/app/bloodsigil/wiki/_components/sections/HowToPlaySection";
import { WikiPage } from "@/app/bloodsigil/wiki/_components/WikiPage";
import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";

export const metadata = {
  title: "Bloodsigil Wiki | Filaments",
  description:
    "Guide to playing Bloodsigil, building maps, and understanding game systems.",
};

export default function HowToPlayPage() {
  return (
    <WikiPage section={wikiSections.howToPlay}>
      <HowToPlaySection />
    </WikiPage>
  );
}
