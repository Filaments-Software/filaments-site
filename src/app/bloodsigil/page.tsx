import { BestiaryGroups } from "@/app/bloodsigil/_components/BestiaryGroups";
import { BloodsigilHero } from "@/app/bloodsigil/_components/BloodsigilHero";
import { CtaRow } from "@/app/bloodsigil/_components/CtaRow";
import { GravescapeTiles } from "@/app/bloodsigil/_components/GravescapeTiles";
import {
  RitualRule,
  SectionBand,
} from "@/app/bloodsigil/_components/SectionBand";
import { SectionHead } from "@/app/bloodsigil/_components/SectionHead";
import { SigilEntries } from "@/app/bloodsigil/_components/SigilEntries";
import { SystemBlocks } from "@/app/bloodsigil/_components/SystemBlocks";
import {
  closingLine,
  loreParagraphs,
  pullQuote,
} from "@/app/bloodsigil/_content/bloodsigil-page";

export const metadata = {
  title: "Bloodsigil | Filaments",
  description:
    "Bloodsigil is a multiplayer zombie survival game for S&Box. A modern reimagining of GMODs Zombie Survival.",
};

export default function BloodsigilPage() {
  return (
    <>
      <BloodsigilHero />

      <SectionBand>
        <SectionHead
          id="the-crimson-eclipse"
          index="01"
          kicker="Lore"
          title="The Eclipse"
        />

        <blockquote className="edge-quote font-special text-wiki-parchment mx-auto my-14 max-w-[60ch] text-center text-[17px] leading-[1.65] sm:text-[19px]">
          <p>{pullQuote}</p>
        </blockquote>

        <div className="text-wiki-body mx-auto mt-16 max-w-[70ch] space-y-4 text-[14.5px] leading-[1.8] md:text-justify">
          {loreParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </SectionBand>

      <RitualRule />

      <SectionBand>
        <GravescapeTiles />
      </SectionBand>

      <RitualRule />

      <SectionBand>
        <SigilEntries />
      </SectionBand>

      <RitualRule />

      <SectionBand>
        <BestiaryGroups />
      </SectionBand>

      <RitualRule />

      <SectionBand>
        <SystemBlocks />
      </SectionBand>

      <RitualRule />

      <SectionBand>
        <div className="flex flex-col items-center text-center">
          <p className="font-special text-wiki-parchment text-[22px] leading-snug sm:text-[27px]">
            {closingLine}
          </p>
          <CtaRow className="mt-9" />
        </div>
      </SectionBand>
    </>
  );
}
