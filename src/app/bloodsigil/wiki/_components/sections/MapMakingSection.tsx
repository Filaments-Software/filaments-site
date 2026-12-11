import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";
import {
  ComponentTable,
  type ComponentTableRow,
} from "@/app/bloodsigil/wiki/_components/ComponentTable";
import {
  Chip,
  CodeBlock,
  Prose,
  SubHeading,
  SubLabel,
} from "@/app/bloodsigil/wiki/_components/Primitives";

const section = wikiSections.mapMaking;
const headings = section.headings;

const requiredComponents: ComponentTableRow[] = [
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

const optionalComponents: ComponentTableRow[] = [
  {
    name: "Door Prefabs",
    requirement: "Optional",
    description:
      "Interactive doors with the Door component. Configurable open angle, speed, rotation axis, and auto-close behavior. Doors open toward or away from the player contextually.",
  },
];

export function MapMakingSection() {
  return (
    <div className="space-y-12">
      <SubHeading id={headings.required.id} title={headings.required.title}>
        <Prose>
          <p>
            Every Bloodsigil map needs the following GameObjects and components
            for the game to function:
          </p>
        </Prose>
        <div className="mt-6">
          <ComponentTable
            caption="Required Bloodsigil map components"
            rows={requiredComponents}
          />
        </div>
      </SubHeading>

      <SubHeading id={headings.optional.id} title={headings.optional.title}>
        <div className="mt-2">
          <ComponentTable
            caption="Optional Bloodsigil map components"
            rows={optionalComponents}
          />
        </div>
      </SubHeading>

      <SubHeading id={headings.testing.id} title={headings.testing.title}>
        <Prose>
          <p>
            Mappers can host a restricted{" "}
            <span className="text-wiki-parchment">Map Test</span> session
            without needing to be on the official whitelist. Add the following
            to your S&amp;box host launch arguments:
          </p>
        </Prose>
        <CodeBlock>+bs_maptest 1</CodeBlock>
        <Prose>
          <p>
            When this convar is set the server creates a{" "}
            <span className="text-wiki-parchment">Friends Only</span> lobby
            capped at <span className="text-wiki-parchment">4 players</span>.
            The lobby name is automatically set to{" "}
            <Chip>[Map Test] &lt;Map Title&gt;</Chip>, so collaborators can find
            it in the Steam friends list or server browser.
          </p>
        </Prose>
        <ul className="text-wiki-body mt-5 max-w-[72ch] list-disc space-y-2 pl-5 text-sm">
          <li>
            <span className="text-wiki-parchment font-semibold">
              Listen server:
            </span>{" "}
            share your Steam ID and friends can connect via{" "}
            <Chip>connect &lt;SteamID&gt;</Chip> or join through the Steam
            friends list.
          </li>
          <li>
            <span className="text-wiki-parchment font-semibold">
              Dedicated server:
            </span>{" "}
            the session appears in the server browser and Steam friends list
            automatically.
          </li>
          <li>
            A yellow <span className="text-wiki-parchment">MAP TEST MODE</span>{" "}
            overlay is shown to all connected players as a reminder.
          </li>
        </ul>

        <div className="mt-8 max-w-[72ch]">
          <SubLabel>In-game overlay</SubLabel>
          <div className="edge-brackets bg-black/45 p-5">
            <div className="font-jetbrains text-wiki-warn text-right uppercase [text-shadow:3px_3px_black]">
              <p className="text-[22px] leading-tight tracking-[1px]">
                Map Test Mode
              </p>
              <p className="text-[13px] leading-tight">
                Friends Only · Max 4 Players
              </p>
            </div>
          </div>
        </div>
      </SubHeading>

      <SubHeading id={headings.tips.id} title={headings.tips.title}>
        <ul className="text-wiki-body max-w-[72ch] list-disc space-y-3 pl-5 text-[15px] leading-[1.8]">
          <li>
            Place{" "}
            <span className="text-wiki-parchment">
              sigil spawns in distinct areas
            </span>{" "}
            so each relocation feels like defending a new position.
          </li>
          <li>
            Give{" "}
            <span className="text-wiki-parchment">
              zombies multiple routes of attack
            </span>
            . Avoid single-choke designs that make barricading trivial.
          </li>
          <li>
            Scatter{" "}
            <span className="text-wiki-parchment">plenty of physics props</span>{" "}
            throughout the map as barricade building materials.
          </li>
          <li>
            <span className="text-wiki-parchment">Bake NavMesh</span> over all
            walkable surfaces, this includes <Chip>Is Blocker</Chip> area
            navmesh objects. You should also make <Chip>leap-required</Chip>{" "}
            navmesh links that can tell AI and bots with leaping capabilities to
            traverse via their abilities.
          </li>
          <li>
            Consider{" "}
            <span className="text-wiki-parchment">vertical gameplay</span>.
            Zombies can jump over low barricades.
          </li>
          <li>
            You only need to place zombie spawns and sigil spawns explicitly.
            Human spawn points come from the Sigil prefab itself, which contains
            a BloodsigilSpawnPoint child object.
          </li>
          <li>
            Add the <Chip>nobuild</Chip> tag to props you do not want players to
            nail barricades to. Objects with this tag are excluded from nail
            placement traces. Use it on scenery, decorative geometry, or any
            surface that should remain unnailable.
          </li>
        </ul>
      </SubHeading>
    </div>
  );
}
