import Image from "next/image";

import { SectionHead } from "./SectionHead";
import { Tag } from "./Tag";
import {
  sigils,
  type SigilId,
  type SigilTone,
} from "../_content/bloodsigil-page";

interface MarkArt {
  src: string;
  width: number;
  height: number;
}

const marks: Record<SigilId, MarkArt> = {
  bloodsigil: {
    src: "/images/bloodsigil/wiki/sigils/blood-sigil.webp",
    width: 510,
    height: 1024,
  },
  "arcane-sigil": {
    src: "/images/bloodsigil/wiki/sigils/arcane-sigil.webp",
    width: 510,
    height: 1024,
  },
  "corrupted-sigil": {
    src: "/images/bloodsigil/wiki/sigils/corrupted-sigil.webp",
    width: 601,
    height: 1154,
  },
};

const toneText: Record<SigilTone, string> = {
  blood: "text-wiki-red-bright",
  arcane: "text-wiki-blue-bright",
  corrupt: "text-wiki-green",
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
        const mark = marks[sigil.id];

        return (
          <article
            key={sigil.id}
            className="edge-row grid grid-cols-1 gap-5 py-7 sm:grid-cols-[72px_1fr] sm:items-start sm:gap-7"
          >
            <Image
              src={mark.src}
              alt=""
              width={mark.width}
              height={mark.height}
              className="h-24 w-auto shrink-0 object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)]"
            />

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
