import Image from "next/image";

import { wikiSideTextClass } from "@/app/bloodsigil/wiki/_components/WikiSide";
import {
  AmmoTile,
  edgeVariants,
} from "@/app/bloodsigil/wiki/_components/Primitives";
import {
  ammoTypes,
  combatLoops,
  undeadWeapons,
  weaponCategories,
  weaponSlots,
} from "@/app/bloodsigil/wiki/_content/weapons";

/** The two loops that meet in every fight, laid out as chains. */
export function CombatLoops() {
  return (
    <div className="mt-6 grid max-w-[72ch] gap-x-8 gap-y-7 sm:grid-cols-2">
      {combatLoops.map((loop) => (
        <div key={loop.title}>
          <p
            className={`font-jetbrains text-[11px] tracking-[0.24em] uppercase ${wikiSideTextClass(loop.side)}`}
          >
            {loop.title}
          </p>
          <ol className="font-jetbrains mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11px] tracking-[0.14em] uppercase">
            {loop.steps.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                <span className="text-wiki-parchment/80">{step}</span>
                {index < loop.steps.length - 1 ? (
                  <span aria-hidden="true" className="text-wiki-muted/60">
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
          <p className="text-wiki-body mt-3 text-[14px] leading-relaxed">
            {loop.body}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Guns by role, then the much shorter undead list. */
export function WeaponCategories() {
  return (
    <div className="mt-6 grid max-w-[72ch] gap-x-8 gap-y-6 sm:grid-cols-2">
      {weaponCategories.map((category) => (
        <div key={category.name}>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-special text-wiki-parchment text-[16px] leading-none tracking-[0.5px]">
              {category.name}
            </h3>
            <span className="font-jetbrains text-wiki-muted/70 text-[9.5px] tracking-[0.16em] uppercase">
              {category.slot}
            </span>
          </div>
          <p className="text-wiki-body mt-2 text-[13.5px] leading-relaxed">
            {category.role}
          </p>
          <p className="font-jetbrains text-wiki-muted mt-1.5 text-[10.5px] leading-relaxed">
            {category.examples}
          </p>
        </div>
      ))}
    </div>
  );
}

export function UndeadWeapons() {
  return (
    <dl className="mt-4 max-w-[46ch] space-y-1.5">
      {undeadWeapons.map((item) => (
        <div
          key={item.weapon}
          className="flex items-baseline justify-between gap-4"
        >
          <dt className="font-jetbrains text-wiki-parchment/85 text-[11.5px]">
            {item.weapon}
          </dt>
          <dd className="font-jetbrains text-wiki-muted text-right text-[10.5px] tracking-[0.04em]">
            {item.use}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function WeaponSlots() {
  return (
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
  );
}

export function AmmoTiles() {
  return (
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
  );
}
