import Image from "next/image";
import { type ReactNode } from "react";

import { Key, MoreLink } from "@/app/bloodsigil/wiki/_components/Primitives";

interface IconNoteProps {
  icon: string;
  /** Bold lead-in, e.g. "Humans". */
  label: string;
  text: string;
}

/** An icon and a one-line note, used for the two sides of the objective. */
export function IconNote({ icon, label, text }: IconNoteProps) {
  return (
    <div className="flex items-start gap-3">
      <Image
        src={icon}
        alt=""
        width={240}
        height={240}
        className="mt-0.5 h-10 w-10 shrink-0 rounded-sm object-contain"
      />
      <p>
        <strong className="text-wiki-parchment font-semibold">{label}</strong>{" "}
        {text}
      </p>
    </div>
  );
}

interface ControlCardProps {
  /** The key the card is about, e.g. "B". */
  keycap: string;
  title: string;
  href: string;
  /** Label of the closing cross-link. */
  link: string;
  children: ReactNode;
}

/** One "press this to do that" card in the controls list. */
export function ControlCard({
  keycap,
  title,
  href,
  link,
  children,
}: ControlCardProps) {
  return (
    <li>
      <div className="flex items-center gap-3">
        <Key>{keycap}</Key>
        <span className="font-special text-wiki-parchment text-[16px] tracking-[0.5px]">
          {title}
        </span>
      </div>
      <div className="text-wiki-body mt-2 text-[14px] leading-relaxed">
        {children}
      </div>
      <MoreLink href={href}>{link}</MoreLink>
    </li>
  );
}
