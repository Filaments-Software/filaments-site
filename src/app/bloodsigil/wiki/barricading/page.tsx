import { BarricadingSection } from "@/app/bloodsigil/wiki/_components/sections/BarricadingSection";
import { WikiPage } from "@/app/bloodsigil/wiki/_components/WikiPage";
import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";

export const metadata = {
  title: "Barricading | Bloodsigil Wiki | Filaments",
  description:
    "Cading, nails, repairs and phasing through barricades in Bloodsigil.",
};

export default function BarricadingPage() {
  return (
    <WikiPage section={wikiSections.barricading}>
      <BarricadingSection />
    </WikiPage>
  );
}
