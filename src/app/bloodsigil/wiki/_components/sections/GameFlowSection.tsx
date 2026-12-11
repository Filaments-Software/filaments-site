import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";
import { Callout } from "@/app/bloodsigil/wiki/_components/Callout";
import {
  Prose,
  SubHeading,
} from "@/app/bloodsigil/wiki/_components/Primitives";

const section = wikiSections.gameFlow;
const headings = section.headings;

export function GameFlowSection() {
  return (
    <div className="space-y-12">
      <SubHeading
        id={headings.preparation.id}
        title={headings.preparation.title}
        index="01"
      >
        <Prose>
          <p>
            All players spawn as humans near the Sigil. Each player receives
            Worth Points to buy a starting loadout from the shop. Use this time
            to explore the map, gather buildables, and fortify your position.
            Any human who dies during Preparation enters a freecam and is queued
            to spawn as a zombie when Wave 1 begins.
          </p>
        </Prose>
      </SubHeading>

      <SubHeading
        id={headings.waves.id}
        title={headings.waves.title}
        index="02"
      >
        <Prose>
          <p>
            The horde arrives. Zombie bots spawn at the start of each wave, and
            any human who dies joins their ranks. Waves grow longer and more
            dangerous as the match progresses. Between waves, brief
            intermissions give survivors time to regroup, resupply, and
            reinforce barricades. The Sigil may relocate during certain
            intermissions; a portal appears at its old position. Population
            dependant.
          </p>
        </Prose>
      </SubHeading>

      <SubHeading
        id={headings.finalWave.id}
        title={headings.finalWave.title}
        index="03"
      >
        <Prose>
          <p>
            Wave 6 is the endgame. When the timer expires, Overtime begins.
            Zombies grow stronger over time and the wave only ends when all
            humans have escaped or fallen. There is no mercy in Overtime.
          </p>
        </Prose>
      </SubHeading>

      <SubHeading
        id={headings.ending.id}
        title={headings.ending.title}
        index="04"
      >
        <Prose>
          <p>
            Results are displayed. If map voting is enabled, players vote on the
            next map before the server transitions.
          </p>
        </Prose>
      </SubHeading>

      <SubHeading
        id={headings.mapProgression.id}
        title={headings.mapProgression.title}
      >
        <Callout>
          <p>
            Bloodsigil features a special map progression system that carries
            over between games. The outcome of each match influences the next
            map:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="text-wiki-red-bright font-semibold">
                Zombie Victory
              </span>{" "}
              shifts the world toward{" "}
              <span className="text-wiki-parchment">Chaotic</span> maps. These
              are beaten-down, ruined environments reflecting the undead
              triumph.
            </li>
            <li>
              <span className="text-wiki-blue-bright font-semibold">
                Human Victory
              </span>{" "}
              shifts the world toward{" "}
              <span className="text-wiki-parchment">Orderly</span> maps. These
              are liminal, pristine spaces representing humanity&apos;s hold.
            </li>
          </ul>
          <p>
            Performance from either team further shapes the voting pool. Strong
            performances expand your side&apos;s map options for the next round.
          </p>
        </Callout>
      </SubHeading>

      <SubHeading
        id={headings.zombieConversion.id}
        title={headings.zombieConversion.title}
      >
        <Prose>
          <p>
            When a human dies during an active wave, they don&apos;t respawn;
            they rise as a zombie, turning against their former allies. Zombie
            players who fall respawn at zombie spawn points after a short delay.
            There is no coming back. Zombies who eat enough brains can redeem
            back to the human team.
          </p>
          <p>
            Deaths during{" "}
            <span className="text-wiki-parchment">Preparation</span> are handled
            differently: the player enters a freecam and is queued to spawn as a
            zombie at the start of Wave 1 rather than converting immediately.
          </p>
        </Prose>
      </SubHeading>

      <SubHeading id={headings.replay.id} title={headings.replay.title}>
        <Prose>
          <div aria-hidden="true" className="edge-rule edge-rule--thin mb-4" />
          <p className="text-wiki-gold/90">
            If the humans are wiped out too early, the game may trigger a{" "}
            <span className="text-wiki-parchment">Replay</span>. The match
            resets to Wave 1 and everyone gets another chance. Only one replay
            is allowed per game.
          </p>
        </Prose>
      </SubHeading>
    </div>
  );
}
