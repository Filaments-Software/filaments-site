import { type ReactNode } from "react";

type TagTone = "wip" | "boss";

const tagTones: Record<TagTone, string> = {
  wip: "bg-wiki-warn text-wiki-bg",
  boss: "bg-wiki-red-bright text-wiki-parchment",
};

interface TagProps {
  children: ReactNode;
  tone?: TagTone;
}

/** A flat label, the same mark the wiki's callouts put over unfinished work. */
export function Tag({ children, tone = "wip" }: TagProps) {
  return (
    <span
      className={`font-special inline-block px-2 pt-1 pb-0.5 text-[10px] leading-none tracking-[0.2em] uppercase ${tagTones[tone]}`}
    >
      {children}
    </span>
  );
}
