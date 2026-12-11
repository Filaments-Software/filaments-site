import { type ReactNode } from "react";

import { ArcaneMark, BloodsigilMark, CorruptedMark } from "./icons";
import { SectionHead } from "./SectionHead";
import { Tag } from "./Tag";
import {
  sigils,
  type SigilId,
  type SigilTone,
} from "../_content/bloodsigil-page";

const marks: Record<SigilId, (props: { className?: string }) => ReactNode> = {
  bloodsigil: BloodsigilMark,
  "arcane-sigil": ArcaneMark,
  "corrupted-sigil": CorruptedMark,
};

const toneText: Record<SigilTone, string> = {
  blood: "text-wiki-red-bright",
  arcane: "text-wiki-blue-bright",
  corrupt: "text-[#c9a3a3]",
};

export function SigilEntries() {
  return (
    <>
      <SectionHead
        id="the-three-sigils"
        index="03"
        kicker="Relics"
        title="The Three Sigils"
      />

      <div className="edge-row edge-row--head font-jetbrains text-wiki-muted hidden gap-4 py-3 text-[10px] tracking-[0.26em] uppercase sm:grid sm:grid-cols-[72px_1fr]">
        <span>Sigil</span>
        <span>Effect</span>
      </div>

      {sigils.map((sigil) => {
        const Mark = marks[sigil.id];

        return (
          <article
            key={sigil.id}
            className="edge-row grid grid-cols-1 gap-5 py-7 sm:grid-cols-[72px_1fr] sm:items-start sm:gap-7"
          >
            <Mark className="h-12 w-12 shrink-0" />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h3
                  className={`font-special text-[20px] leading-none ${toneText[sigil.tone]}`}
                >
                  {sigil.name}
                </h3>
                {sigil.wip ? <Tag>WIP</Tag> : null}
              </div>

              <p className="text-wiki-body mt-2.5 max-w-[62ch] text-[14px] leading-[1.75]">
                {sigil.intro}
              </p>

              <ul className="mt-4 space-y-1.5">
                {sigil.effects.map((effect) => (
                  <li
                    key={effect}
                    className="text-wiki-muted font-jetbrains flex gap-2.5 text-[12px] leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="text-wiki-red-bright/60 shrink-0"
                    >
                      —
                    </span>
                    <span>{effect}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </>
  );
}
