import { SectionHead } from "./SectionHead";
import { Tag } from "./Tag";
import { systems } from "../_content/bloodsigil-page";

export function SystemBlocks() {
  return (
    <>
      <SectionHead
        id="gameplay-systems"
        index="05"
        kicker="Systems"
        title="Gameplay Systems"
      />

      <div className="grid grid-cols-1 gap-x-14 gap-y-14 md:grid-cols-2">
        {systems.map((system) => (
          <section key={system.id} aria-labelledby={`system-${system.id}`}>
            <div className="flex items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-jetbrains text-wiki-red-bright text-[11px] tracking-[0.2em]">
                  {system.index}
                </span>
                <h3
                  id={`system-${system.id}`}
                  className="font-special text-wiki-parchment text-[19px] leading-snug"
                >
                  {system.name}
                </h3>
              </div>
              {system.wip ? <Tag>WIP</Tag> : null}
            </div>

            <span
              aria-hidden="true"
              className="edge-rule edge-rule--thin mt-3 block"
            />

            <p className="text-wiki-body mt-4 text-[14px] leading-[1.75]">
              {system.body}
            </p>
            <p className="text-wiki-muted mt-3 text-[12.5px] leading-relaxed">
              {system.note}
            </p>
          </section>
        ))}
      </div>
    </>
  );
}
