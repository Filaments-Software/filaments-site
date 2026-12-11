import { GameFlowSection } from "@/app/bloodsigil/wiki/_components/sections/GameFlowSection";
import { WikiPage } from "@/app/bloodsigil/wiki/_components/WikiPage";
import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";

export const metadata = {
  title: "Game Flow & Rounds | Bloodsigil Wiki | Filaments",
  description:
    "Preparation, waves, the final wave, map progression and replays in Bloodsigil.",
};

export default function GameFlowPage() {
  return (
    <WikiPage section={wikiSections.gameFlow}>
      <GameFlowSection />
    </WikiPage>
  );
}
