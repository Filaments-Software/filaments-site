import {
  type WikiSide,
  wikiSideMeta,
} from "@/app/bloodsigil/wiki/_content/wiki-structure";

interface SideTone {
  /** Text colour for labels that sit on the page background. */
  text: string;
  /** Tinted chip, no border: the same edge language as the rest of the wiki. */
  chip: string;
}

const sideTones: Record<WikiSide, SideTone> = {
  both: {
    text: "text-wiki-parchment/70",
    chip: "bg-wiki-panel-2 text-wiki-parchment/70",
  },
  humans: {
    text: "text-wiki-blue-bright",
    chip: "bg-wiki-blue-bright/[0.15] text-wiki-blue-bright",
  },
  zombies: {
    text: "text-wiki-red-bright",
    chip: "bg-wiki-red-bright/[0.15] text-wiki-red-bright",
  },
};

export function wikiSideTextClass(side: WikiSide): string {
  return sideTones[side].text;
}

/** The page-header badge: which side of the round this page belongs to. */
export function SideTag({ side }: { side: WikiSide }) {
  return (
    <span
      className={`font-jetbrains inline-flex items-center gap-2 px-2.5 pt-1 pb-0.5 text-[10px] leading-none tracking-[0.2em] uppercase ${sideTones[side].chip}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current"
      />
      {wikiSideMeta[side].pageTitle}
    </span>
  );
}
