import Image from "next/image";

import { Tag } from "@/app/bloodsigil/_components/Tag";
import {
  type ZombieArchetype,
  type ZombieMechanic,
  type ZombieRole,
  type ZombieVariant,
  zombieArchetypes,
  zombieRoleInfo,
} from "@/app/bloodsigil/wiki/_content/zombie-archetypes";

const CARD_SIZES = "(max-width: 640px) 60vw, (max-width: 1280px) 30vw, 20vw";

interface CardArtProps {
  src?: string;
  width?: number;
  height?: number;
}

function CardArt({ src, width = 420, height = 533 }: CardArtProps) {
  return (
    <div className="flex h-[230px] items-end justify-center sm:h-[260px]">
      {src ? (
        <Image
          src={src}
          alt=""
          width={width}
          height={height}
          sizes={CARD_SIZES}
          className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_26px_rgba(0,0,0,0.6)] transition duration-300 group-hover:-translate-y-1"
        />
      ) : null}
    </div>
  );
}

function MechanicList({ items }: { items: readonly ZombieMechanic[] }) {
  return (
    <dl className="mt-4 space-y-1">
      {items.map((item) => (
        <div
          key={`${item.label}-${item.value}`}
          className="flex items-baseline justify-between gap-3"
        >
          <dt className="font-jetbrains text-wiki-muted/70 text-[10px] tracking-[0.18em] uppercase">
            {item.label}
          </dt>
          <dd className="font-jetbrains text-wiki-parchment/80 text-right text-[11px] tracking-[0.04em]">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function VariantList({ items }: { items: readonly ZombieVariant[] }) {
  if (items.length === 0) return null;

  return (
    <div className="mt-4 border-t border-white/5 pt-3">
      <p className="font-jetbrains text-wiki-muted/70 text-[10px] tracking-[0.18em] uppercase">
        Later forms
      </p>
      <p className="font-jetbrains text-wiki-parchment/75 mt-1.5 text-[11px] leading-relaxed tracking-[0.04em]">
        {items.map((variant, index) => (
          <span key={variant.name}>
            {index > 0 ? <span className="text-wiki-muted/50"> · </span> : null}
            {variant.name}{" "}
            <span className="text-wiki-muted/60">W{variant.wave}</span>
          </span>
        ))}
      </p>
    </div>
  );
}

function CardTitle({ name }: { name: string }) {
  return (
    <h3 className="font-special text-wiki-parchment text-[18px] leading-none tracking-[0.5px]">
      {name}
    </h3>
  );
}

function ZombieCard({
  entry,
  boss = false,
}: {
  entry: ZombieArchetype;
  boss?: boolean;
}) {
  return (
    <article className="group flex flex-col">
      <CardArt
        src={entry.image}
        width={entry.imageWidth}
        height={entry.imageHeight}
      />

      <div className="edge-rule mt-2" aria-hidden="true" />

      <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5">
        <CardTitle name={entry.name} />
        {entry.alias ? (
          <span className="font-jetbrains text-wiki-gold/80 text-[10px] tracking-[0.2em] uppercase">
            {entry.alias}
          </span>
        ) : null}
        {boss ? (
          <Tag tone="boss">
            {entry.tier === "demiboss" ? "Demiboss" : "Boss"}
          </Tag>
        ) : null}
        {entry.wip ? <Tag>WIP</Tag> : null}
        {typeof entry.unlockWave === "number" ? (
          <span className="font-jetbrains text-wiki-muted/70 ml-auto text-[10px] tracking-[0.2em] uppercase">
            Wave {entry.unlockWave}
          </span>
        ) : null}
      </div>

      <p className="text-wiki-body mt-2.5 text-[14px] leading-relaxed whitespace-pre-line">
        {entry.description}
      </p>

      <MechanicList items={entry.mechanics} />
      <VariantList items={entry.variants} />
    </article>
  );
}

/** One role's lede plus every archetype that fills it. */
export function ArchetypeGrid({ role }: { role: ZombieRole }) {
  const info = zombieRoleInfo.find((entry) => entry.key === role);
  const entries = zombieArchetypes.filter((entry) => entry.role === role);

  return (
    <>
      {info ? (
        <p className="text-wiki-body max-w-[72ch] text-[15px] leading-[1.8]">
          {info.lede}
        </p>
      ) : null}
      <div className="mt-7 grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
        {entries.map((entry) => (
          <ZombieCard key={entry.key} entry={entry} boss={role === "bosses"} />
        ))}
      </div>
    </>
  );
}
