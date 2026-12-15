import { type ComponentTableRow } from "@/app/bloodsigil/wiki/_components/ComponentTable";

export const spawnPoints: ComponentTableRow[] = [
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

export const buildables: ComponentTableRow[] = [
  {
    name: "Buildable",
    description:
      "Automatically added to physics props on load. No manual placement needed. HP is derived from the prop's mass, so mappers must set up physics primitives in modeldoc. Props need a Rigidbody, collider, renderer, and NavMeshArea. Mappers can override health by manually adding Buildable components to props",
  },
];

export const worldObjects: ComponentTableRow[] = [
  {
    name: "Door",
    description:
      "Interactive door players can open and close. Configure rotation axis, open angle, speed, and auto-close behavior",
  },
];
