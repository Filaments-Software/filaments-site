import Image from "next/image";

import { sigils } from "@/app/bloodsigil/wiki/_content/sigils";

const CARD_SIZES = "(max-width: 640px) 55vw, (max-width: 1280px) 30vw, 18vw";

/** The three Sigils, as cards with their art and their spec list. */
export function SigilCards() {
  return (
    <div className="mt-4 grid gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
      {sigils.map((entry) => (
        <article key={entry.key} className="group flex flex-col">
          <div className="flex h-[210px] items-end justify-center sm:h-[230px]">
            <Image
              src={entry.image}
              alt=""
              loading="eager"
              width={entry.imageWidth}
              height={entry.imageHeight}
              sizes={CARD_SIZES}
              className="h-full w-auto object-contain object-bottom drop-shadow-[0_18px_26px_rgba(0,0,0,0.6)] transition duration-300 group-hover:-translate-y-1"
            />
          </div>

          <div className="edge-rule mt-2" aria-hidden="true" />

          <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5">
            <h3 className="font-special text-wiki-parchment text-[18px] leading-none tracking-[0.5px]">
              {entry.name}
            </h3>
            <span
              className={`font-jetbrains text-[10px] tracking-[0.2em] uppercase ${entry.tone}`}
            >
              {entry.alias}
            </span>
          </div>

          <p className="text-wiki-body mt-2.5 text-[14px] leading-relaxed">
            {entry.description}
          </p>

          <dl className="mt-4 space-y-1">
            {entry.mechanics.map((item) => (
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
        </article>
      ))}
    </div>
  );
}
