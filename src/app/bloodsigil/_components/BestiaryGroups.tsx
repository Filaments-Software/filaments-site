import { SectionHead } from "./SectionHead";
import { Tag } from "./Tag";
import { bestiary, bestiaryLede } from "../_content/bloodsigil-page";

export function BestiaryGroups() {
  return (
    <>
      <SectionHead
        id="the-hunger-of-the-dead"
        index="04"
        kicker="Bestiary"
        title="The Hunger of the Dead"
        lede={bestiaryLede}
      />

      <div className="grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-3">
        {bestiary.map((group) => (
          <section key={group.id} aria-labelledby={`bestiary-${group.id}`}>
            <div className="edge-row edge-row--head flex flex-wrap items-center justify-between gap-3 py-3">
              <h3
                id={`bestiary-${group.id}`}
                className="font-special text-wiki-parchment text-[17px] leading-none"
              >
                {group.name}
              </h3>
              <div className="flex items-center gap-1.5">
                {group.wip ? <Tag>WIP</Tag> : null}
                {group.boss ? <Tag tone="boss">Boss</Tag> : null}
              </div>
            </div>

            <dl>
              {group.entries.map((entry) => (
                <div
                  key={entry.name}
                  className={entry.more ? "pt-3" : "edge-row py-3"}
                >
                  {entry.more ? (
                    <dt className="font-jetbrains text-wiki-muted pt-1 text-[10.5px] tracking-[0.26em] uppercase">
                      {entry.name}
                    </dt>
                  ) : (
                    <>
                      <dt className="text-wiki-parchment text-[13.5px] font-semibold">
                        {entry.name}
                      </dt>
                      <dd className="text-wiki-muted mt-1 text-[12.5px] leading-relaxed">
                        {entry.detail}
                      </dd>
                    </>
                  )}
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </>
  );
}
