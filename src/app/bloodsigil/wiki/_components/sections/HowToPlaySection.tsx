import Image from "next/image";
import Link from "next/link";

import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";
import {
  Chip,
  Key,
  Prose,
  SubHeading,
  SubLabel,
} from "@/app/bloodsigil/wiki/_components/Primitives";

const section = wikiSections.howToPlay;
const headings = section.headings;

export function HowToPlaySection() {
  return (
    <div className="space-y-12">
      <SubHeading id={headings.objective.id} title={headings.objective.title}>
        <Prose>
          <div className="flex items-start gap-3">
            <Image
              src="/images/bloodsigil/survivoricon.png"
              alt=""
              width={240}
              height={240}
              className="mt-0.5 h-10 w-10 shrink-0 rounded-sm object-contain"
            />
            <p>
              <strong className="text-wiki-parchment font-semibold">
                Humans
              </strong>{" "}
              must survive six waves of escalating zombie attacks and escape
              through the portal after the final wave. Build barricades, buy
              weapons, and protect the Arcane Sigil.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Image
              src="/images/bloodsigil/zombieicon.png"
              alt=""
              width={240}
              height={240}
              className="mt-0.5 h-10 w-10 shrink-0 rounded-sm object-contain"
            />
            <p>
              <strong className="text-wiki-parchment font-semibold">
                Zombies
              </strong>{" "}
              must eliminate all humans. Every human who falls rises as one of
              the horde. Tear down barricades, overwhelm the survivors, and let
              nothing escape.
            </p>
          </div>
        </Prose>
      </SubHeading>

      <SubHeading id={headings.controls.id} title={headings.controls.title}>
        <div className="space-y-6">
          <p className="text-wiki-body max-w-[72ch] text-[15px] leading-[1.8]">
            Heres some essential keybind information when you join for the first time:
          </p>

          <ul className="max-w-[72ch] space-y-15">
            <li>
              <div className="flex items-center gap-3">
                <Key>B</Key>
                <span className="font-special text-wiki-parchment text-[16px] tracking-[0.5px]">
                  Buy menu
                </span>
              </div>
              <p className="text-wiki-body mt-2 text-[14px] leading-relaxed">
                During Preparation you spend Worth Points at the Worth Shop.
                Once the round starts, buying moves to Arsenal Crates deployed
                in the world and costs Regular Points.
              </p>
              <Link
                href="/bloodsigil/wiki/weapons"
                className="font-jetbrains text-wiki-muted hover:text-wiki-gold focus-visible:outline-wiki-gold mt-2 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span aria-hidden="true">→</span> Weapons &amp; Combat
              </Link>
            </li>

            <li>
              <div className="flex items-center gap-3">
                <Key>E</Key>
                <span className="font-special text-wiki-parchment text-[16px] tracking-[0.5px]">
                  Cading
                </span>
              </div>
              <p className="text-wiki-body mt-2 text-[14px] leading-relaxed">
                Grab a physics prop with <Key>E</Key>, hold <Key>R</Key> to
                rotate it, and scroll to push or pull. Nail it to a wall or to
                another prop and it becomes a Foundation that anchors the stack.
                A barricade is only as good as its foundation.
              </p>
              <Link
                href="/bloodsigil/wiki/barricading"
                className="font-jetbrains text-wiki-muted hover:text-wiki-gold focus-visible:outline-wiki-gold mt-2 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span aria-hidden="true">→</span> Barricading
              </Link>
            </li>

            <li>
              <div className="flex items-center gap-3">
                <Key>Z</Key>
                <span className="font-special text-wiki-parchment text-[16px] tracking-[0.5px]">
                  Phasing
                </span>
              </div>
              <p className="text-wiki-body mt-2 text-[14px] leading-relaxed">
                Hold <Key>Z</Key> to pass through your own foundations at
                greatly reduced speed. It is the fastest way in and out of a
                cade, and the most dangerous, because you are exposed while
                doing it.
              </p>
              <Link
                href="/bloodsigil/wiki/barricading#barricading-phasing"
                className="font-jetbrains text-wiki-muted hover:text-wiki-gold focus-visible:outline-wiki-gold mt-2 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span aria-hidden="true">→</span> Phasing
              </Link>
            </li>
          </ul>

          <div>
            <SubLabel>Essential controls</SubLabel>
            <ul className="text-wiki-body grid max-w-[72ch] gap-x-10 gap-y-5 text-sm sm:grid-cols-2">
              <li>
                <Key>E</Key> - Grab, carry, use
              </li>
              <li>
                Hold <Key>R</Key> - Rotate a held prop
              </li>
              <li>
                <Key>Scroll</Key> - Push / pull distance
              </li>
              <li>
                <Key>X</Key> - Freeze a buildable (Hammer)
              </li>
              <li>
                Hammer <Key>LMB</Key> / <Key>RMB</Key> - Repair / nail
              </li>
              <li>
                <Key>Z</Key> - Phase through foundations
              </li>
              <li>
                <Key>B</Key> - Buy menu
              </li>
            </ul>
          </div>
        </div>
      </SubHeading>

      <SubHeading id={headings.currency.id} title={headings.currency.title}>
        <Prose>
          <p>
            Buying is split across three currencies and three places: the Worth
            Shop from the <Key>B</Key> menu in Preparation, Arsenal Crates for
            Regular Points, and the Dark Shop for Dark Points.
          </p>
          <p>
            <Chip tone="gold">Worth Points</Chip> are granted during
            Preparation. Spend them at the Worth Shop for your starting loadout.
            They reset once the first wave begins.
          </p>
          <p>
            <Chip tone="green">Regular Points</Chip> are earned by humans for
            fighting zombies. Spend them at Arsenal Crates deployed during the
            match.
          </p>
          <p>
            <Chip tone="purple">Dark Points</Chip> are earned by zombies through
            destruction and violence against the living. Spend them at the Dark
            Shop to obtain upgrades.
          </p>
        </Prose>
      </SubHeading>

      <SubHeading id={headings.bloodArmor.id} title={headings.bloodArmor.title}>
        <div className="flex max-w-[72ch] items-start gap-4">
          <Image
            src="/images/bloodsigil/bloodarmor.png"
            alt=""
            width={80}
            height={80}
            className="h-14 w-14 shrink-0 object-contain"
          />
          <Prose>
            <p>
              Dealing melee damage to zombies grants{" "}
              <span className="text-wiki-parchment">Blood Armor</span>, a
              protective layer forged from aggression. The more violence you
              inflict, the harder you are to kill. Blood Armor absorbs a portion
              of incoming damage, rewarding those who fight on the front lines.
            </p>
          </Prose>
        </div>
      </SubHeading>
    </div>
  );
}
