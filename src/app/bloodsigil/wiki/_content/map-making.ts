import { type ComponentTableRow } from "@/app/bloodsigil/wiki/_components/ComponentTable";

export const requiredComponents: ComponentTableRow[] = [
  {
    name: "BloodsigilSpawnPoint (Human)",
    requirement: "Multiple",
    description:
      "Spawn locations for human players. Set IsZombie to false. Human spawn points also come from the Sigil prefab itself (it contains a child spawn point), but additional ones can be placed throughout the defensible area.",
  },
  {
    name: "BloodsigilSpawnPoint (Zombie)",
    requirement: "Multiple",
    description:
      "Spawn locations for zombie players and bots. Set IsZombie to true. Place these away from the human area so zombies have to fight their way in.",
  },
  {
    name: "SigilSpawnPoint",
    requirement: "2–3 minimum",
    description:
      "Locations where the Sigil can appear. The game picks one at random on start, and the Sigil relocates to a different one during certain intermissions. Place at least 2–3 in distinct areas of the map.",
  },
  {
    name: "Buildable Objects",
    requirement: "Many",
    description:
      "Physics props are automatically converted to Buildables on load. Total HP is determined by prop mass, so mappers must create physics primitives on props via modeldoc or override the health in the buildable component.",
  },
  {
    name: "NavMesh",
    requirement: "Required",
    description:
      "A NavMesh is essential for zombie AI pathfinding. Without it, bots and AFK zombie players cannot navigate. Ensure all walkable surfaces are covered and add blocker areas at your discretion.",
  },
];

export const optionalComponents: ComponentTableRow[] = [
  {
    name: "Door Prefabs",
    requirement: "Optional",
    description:
      "Interactive doors with the Door component. Configurable open angle, speed, rotation axis, and auto-close behavior. Doors open toward or away from the player contextually.",
  },
];
