import { MapMakingSection } from "@/app/bloodsigil/wiki/_components/sections/MapMakingSection";
import { WikiPage } from "@/app/bloodsigil/wiki/_components/WikiPage";
import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";

export const metadata = {
  title: "Map Making Guide | Bloodsigil Wiki | Filaments",
  description:
    "Building a Bloodsigil map: required components, testing and design tips.",
};

export default function MapMakingPage() {
  return (
    <WikiPage section={wikiSections.mapMaking}>
      <MapMakingSection />
    </WikiPage>
  );
}
