import { WeaponsSection } from "@/app/bloodsigil/wiki/_components/sections/WeaponsSection";
import { WikiPage } from "@/app/bloodsigil/wiki/_components/WikiPage";
import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";

export const metadata = {
  title: "Weapons & Combat | Bloodsigil Wiki | Filaments",
  description:
    "Weapon slots, combat, ammo types and deployables in Bloodsigil.",
};

export default function WeaponsPage() {
  return (
    <WikiPage section={wikiSections.weapons}>
      <WeaponsSection />
    </WikiPage>
  );
}
