import Image from "next/image";

import { WikiIcon } from "@/app/bloodsigil/wiki/_components/WikiIcon";
import { type StatusEffectEntry } from "@/app/bloodsigil/wiki/_content/status-effects";

type StatusEffectTone = "buff" | "debuff";

interface StatusEffectGridProps {
  entries: readonly StatusEffectEntry[];
  tone: StatusEffectTone;
}

const toneStyles: Record<StatusEffectTone, { label: string; text: string }> = {
  buff: { label: "Buff", text: "text-wiki-green" },
  debuff: { label: "Debuff", text: "text-wiki-red-bright" },
};

function StatusEffectIcon({ entry }: { entry: StatusEffectEntry }) {
  return (
    <div className="edge-frame-tile flex h-16 w-16 shrink-0 items-center justify-center bg-black/25 p-2">
      {entry.icon ? (
        <Image
          src={entry.icon}
          alt=""
          width={128}
          height={128}
          className="h-11 w-11 object-contain"
        />
      ) : (
        <WikiIcon name="sparkles" className="text-wiki-muted/50 h-8 w-8" />
      )}
    </div>
  );
}

function StatusEffectCard({
  entry,
  tone,
}: {
  entry: StatusEffectEntry;
  tone: StatusEffectTone;
}) {
  const styles = toneStyles[tone];

  return (
    <article className="flex flex-col">
      <div className="flex items-start gap-4">
        <StatusEffectIcon entry={entry} />
        <div className="min-w-0 pt-0.5">
          <p
            className={`font-jetbrains text-[10px] tracking-[0.2em] uppercase ${styles.text}`}
          >
            {styles.label}
          </p>
          <h3 className="font-special text-wiki-parchment mt-1 text-[18px] leading-none tracking-[0.5px]">
            {entry.name}
          </h3>
        </div>
      </div>

      <p className="text-wiki-body mt-3 text-[13.5px] leading-relaxed">
        {entry.effect}
      </p>

      {entry.meta?.length ? (
        <dl className="mt-3 space-y-1">
          {entry.meta.map((item) => (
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
      ) : null}
    </article>
  );
}

/** One status effect group: Blood Perk buffs, other buffs, or debuffs. */
export function StatusEffectGrid({ entries, tone }: StatusEffectGridProps) {
  return (
    <div className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      {entries.map((entry) => (
        <StatusEffectCard key={entry.key} entry={entry} tone={tone} />
      ))}
    </div>
  );
}
