import { ComponentReferenceSection } from "@/app/bloodsigil/wiki/_components/sections/ComponentReferenceSection";
import { WikiPage } from "@/app/bloodsigil/wiki/_components/WikiPage";
import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";

export const metadata = {
  title: "Component Reference | Bloodsigil Wiki | Filaments",
  description:
    "Bloodsigil's spawn points, buildables and world object components.",
};

export default function ComponentReferencePage() {
  return (
    <WikiPage section={wikiSections.componentReference}>
      <ComponentReferenceSection />
    </WikiPage>
  );
}
