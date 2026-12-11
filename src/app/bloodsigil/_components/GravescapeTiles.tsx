import { type ReactNode } from "react";

import { RuinsMark, SigilRuneMark, WardenMark } from "./icons";
import { SectionHead } from "./SectionHead";
import {
  gravescapes,
  gravescapeLede,
  type GravescapeId,
} from "../_content/bloodsigil-page";

const marks: Record<
  GravescapeId,
  (props: { className?: string }) => ReactNode
> = {
  "born-from-collapse": RuinsMark,
  "dominated-by-sigils": SigilRuneMark,
  "wardens-of-the-dead": WardenMark,
};

/**
 * Three columns marked off by a rule across the top, not enclosed by a card.
 * A baked ring at this size collapses into a thin straight border, which is
 * precisely what the edge language exists to avoid.
 */
export function GravescapeTiles() {
  return (
    <>
      <SectionHead
        id="the-gravescapes"
        index="02"
        kicker="Places"
        title="The Gravescapes"
        lede={gravescapeLede}
      />

      <div className="grid gap-x-10 gap-y-12 md:grid-cols-3">
        {gravescapes.map((item) => {
          const Mark = marks[item.id];

          return (
            <article
              key={item.id}
              className="flex flex-col items-center text-center"
            >
              <span
                aria-hidden="true"
                className="edge-rule mb-7 block w-full"
              />
              <Mark className="mb-5 h-9 w-9" />
              <h3 className="font-special text-wiki-parchment mb-3 text-[18px] leading-snug">
                {item.title}
              </h3>
              <p className="text-wiki-muted text-[13.5px] leading-[1.75]">
                {item.body}
              </p>
            </article>
          );
        })}
      </div>
    </>
  );
}
