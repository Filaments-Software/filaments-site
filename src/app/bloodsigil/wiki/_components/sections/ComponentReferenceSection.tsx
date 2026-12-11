import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";
import {
  ComponentTable,
  type ComponentTableRow,
} from "@/app/bloodsigil/wiki/_components/ComponentTable";
import {
  Prose,
  SubHeading,
} from "@/app/bloodsigil/wiki/_components/Primitives";

const section = wikiSections.componentReference;
const headings = section.headings;

const spawnPoints: ComponentTableRow[] = [
  {
    name: "BloodsigilSpawnPoint",
    description:
      "Marks where players spawn. Set IsZombie to true for zombie spawns, false for human spawns",
  },
  {
    name: "SigilSpawnPoint",
    description:
      "Marks a potential sigil location. The game picks one at random on start and may relocate between waves. Place at least 2–3 in distinct areas",
  },
];

const buildables: ComponentTableRow[] = [
  {
    name: "Buildable",
    description:
      "Automatically added to physics props on load. No manual placement needed. HP is derived from the prop's mass, so mappers must set up physics primitives in modeldoc. Props need a Rigidbody, collider, renderer, and NavMeshArea. Mappers can override health by manually adding Buildable components to props",
  },
];

const worldObjects: ComponentTableRow[] = [
  {
    name: "Door",
    description:
      "Interactive door players can open and close. Configure rotation axis, open angle, speed, and auto-close behavior",
  },
];

export function ComponentReferenceSection() {
  return (
    <div className="space-y-12">
      <Prose>
        <p>
          Components and data assets that mappers place or configure directly in
          the S&amp;box scene editor. Engine-internal systems are excluded.
        </p>
      </Prose>

      <SubHeading
        id={headings.spawnPoints.id}
        title={headings.spawnPoints.title}
      >
        <ComponentTable caption="Spawn point components" rows={spawnPoints} />
      </SubHeading>

      <SubHeading id={headings.buildables.id} title={headings.buildables.title}>
        <ComponentTable caption="Buildable components" rows={buildables} />
      </SubHeading>

      <SubHeading
        id={headings.worldObjects.id}
        title={headings.worldObjects.title}
      >
        <ComponentTable caption="World object components" rows={worldObjects} />
      </SubHeading>
    </div>
  );
}
