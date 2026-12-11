import Image from "next/image";

import { wikiSections } from "@/app/bloodsigil/wiki/_content/wiki-structure";
import { Callout } from "@/app/bloodsigil/wiki/_components/Callout";
import {
  AmmoTile,
  edgeVariants,
  Key,
  Prose,
  SubHeading,
  SubLabel,
} from "@/app/bloodsigil/wiki/_components/Primitives";

const section = wikiSections.weapons;
const headings = section.headings;

const weaponSlots = [
  { name: "Primary", icon: "/images/bloodsigil/m4a1.png", example: "M4A1" },
  { name: "Secondary", icon: "/images/bloodsigil/usp.png", example: "USP" },
  { name: "Melee", icon: "/images/bloodsigil/fists.png", example: "Fists" },
  { name: "Tool", icon: "/images/bloodsigil/hammer.png", example: "Hammer" },
  {
    name: "Consumables",
    icon: "/images/bloodsigil/grenade.png",
    example: "Grenade",
  },
  {
    name: "Deployable",
    icon: "/images/bloodsigil/arsenalcrate.png",
    example: "Arsenal Crate",
  },
] as const;

const ammoTypes = [
  { name: "Pistol", icon: "/images/bloodsigil/wiki/ammo/pistol.png" },
  { name: "Shotgun", icon: "/images/bloodsigil/wiki/ammo/shotgun.png" },
  { name: "SMG", icon: "/images/bloodsigil/wiki/ammo/smg.png" },
  { name: "Assault", icon: "/images/bloodsigil/wiki/ammo/assault.png" },
  { name: "Sniper", icon: "/images/bloodsigil/wiki/ammo/sniper.png" },
  { name: "Energy", icon: "/images/bloodsigil/wiki/ammo/energy.png" },
  { name: "Scrap", icon: "/images/bloodsigil/wiki/ammo/scrap.png" },
  { name: "Nail", icon: "/images/bloodsigil/wiki/ammo/nail.png" },
  { name: "Medicine", icon: "/images/bloodsigil/wiki/ammo/medicine.png" },
] as const;

export function WeaponsSection() {
  return (
    <div className="space-y-12">
      <SubHeading id={headings.slots.id} title={headings.slots.title}>
        <Prose>
          <p>
            Players carry weapons across multiple slots, accessible with the
            number keys <Key>1</Key>–<Key>6</Key> or the scroll wheel. Slots are
            categorized by weapon type: primary firearms, sidearms, melee
            weapons, tools, and deployables. Every player starts with their
            fists. You&apos;re not limited to how many you can hold.
          </p>
        </Prose>
        <div className="mt-6 grid max-w-[72ch] gap-3 sm:grid-cols-2">
          {weaponSlots.map((slot, index) => (
            <div
              key={slot.name}
              data-v={edgeVariants[index % edgeVariants.length] ?? "a"}
              className="edge-frame-slot flex items-center gap-3 bg-black/20 px-3 py-2.5 transition"
            >
              <Image
                src={slot.icon}
                alt=""
                width={200}
                height={100}
                className="h-10 w-14 shrink-0 object-contain"
              />
              <div className="min-w-0">
                <div className="font-special text-wiki-parchment text-[15px]">
                  {slot.name}
                </div>
                <div className="font-jetbrains text-wiki-muted text-[10px] tracking-[0.16em] uppercase">
                  e.g. {slot.example}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SubHeading>

      <SubHeading id={headings.combat.id} title={headings.combat.title}>
        <Prose>
          <p>
            Weapons range from pistols and shotguns to assault rifles and energy
            weapons, each with their own ammo type. Headshots deal increased
            damage. All combat is lag-compensated, so what you see on your
            screen is what counts.
          </p>
          <p>
            The <span className="text-wiki-parchment">Hammer</span> is a
            multi-purpose tool: it repairs damaged buildables, places and
            removes nails, and can freeze objects in place with{" "}
            <span className="text-wiki-parchment">X</span>.
          </p>
        </Prose>
      </SubHeading>

      <SubHeading id={headings.ammo.id} title={headings.ammo.title}>
        <Prose>
          <p>
            Different weapons consume different ammunition. Keep your reserves
            stocked.
          </p>
        </Prose>
        <ul className="mt-6 flex max-w-[72ch] flex-wrap gap-3">
          {ammoTypes.map((ammo, index) => (
            <li key={ammo.name}>
              <AmmoTile
                name={ammo.name}
                icon={ammo.icon}
                variant={edgeVariants[index % edgeVariants.length] ?? "a"}
              />
            </li>
          ))}
        </ul>
      </SubHeading>

      <SubHeading
        id={headings.deployables.id}
        title={headings.deployables.title}
      >
        <div className="space-y-8">
          <div>
            <SubLabel>Arsenal Crates</SubLabel>
            <Prose>
              <p>
                Arsenal Crates are portable weapon shops that players can
                purchase and deploy into the world. Once placed, any human can
                interact with a crate to buy weapons and supplies using Regular
                Points. Each player can only deploy one if they don&apos;t have
                one already or far enough away from another Arsenal Crate.
                Crates can be destroyed by zombies, so place them wisely.
              </p>
            </Prose>
          </div>

          <div>
            <SubLabel>Resupply Crates</SubLabel>
            <Prose>
              <p>
                A deployable resupply station that humans can place in the
                world. Once active, nearby players can interact with it to
                restock ammunition. Can be destroyed by zombies.
              </p>
            </Prose>
          </div>

          <div>
            <SubLabel>Remantlers</SubLabel>
            <Callout variant="b">
              <p>
                A deployable tool station that will let nearby players upgrade
                their equipment.
              </p>
              <p>
                Weapons have tiers. Higher tiers unlock as the game progresses.
              </p>
              <p>
                Add specific attachments to uptick your weapon&apos;s tier, e.g.
                USP with a mag upgrade becomes USP+1.
              </p>
            </Callout>
          </div>
        </div>
      </SubHeading>
    </div>
  );
}
