import Image from "next/image";
import Link from "next/link";
import { type ReactNode } from "react";

interface SubHeadingProps {
  id: string;
  title: string;
  index?: string;
  children: ReactNode;
}

export function SubHeading({ id, title, index, children }: SubHeadingProps) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-28 focus:outline-none lg:scroll-mt-20"
    >
      <h2
        id={`${id}-heading`}
        className="font-special text-wiki-parchment mb-4 text-[21px] leading-snug tracking-[1px] sm:text-[23px]"
      >
        {index ? (
          <span className="text-wiki-red-bright font-jetbrains mr-3 align-baseline text-[12px] tracking-normal">
            {index}
          </span>
        ) : null}
        {title}
      </h2>
      {children}
    </section>
  );
}

export function SubLabel({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-wiki-gold font-jetbrains mb-2 text-[11px] tracking-[0.24em] uppercase">
      {children}
    </h3>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="text-wiki-body max-w-[72ch] space-y-4 text-[15px] leading-[1.8] md:text-justify">
      {children}
    </div>
  );
}

interface MoreLinkProps {
  href: string;
  children: ReactNode;
}

/** The `→ LABEL` cross-link that closes a section. */
export function MoreLink({ href, children }: MoreLinkProps) {
  return (
    <Link
      href={href}
      className="font-jetbrains text-wiki-muted hover:text-wiki-gold focus-visible:outline-wiki-gold mt-2 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase transition focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span aria-hidden="true">→</span> {children}
    </Link>
  );
}

type ChipTone = "default" | "gold" | "green" | "purple";

interface ChipProps {
  children: ReactNode;
  tone?: ChipTone;
}

const chipTones: Record<ChipTone, string> = {
  default: "text-wiki-parchment",
  gold: "text-wiki-gold",
  green: "text-wiki-green",
  purple: "text-wiki-purple",
};

export function Chip({ children, tone = "default" }: ChipProps) {
  return (
    <code
      className={`bg-wiki-panel-2 font-jetbrains mx-0.5 inline-block rounded-sm px-2 py-0.5 text-[12.5px] ${chipTones[tone]}`}
    >
      {children}
    </code>
  );
}

export function Key({ children }: { children: ReactNode }) {
  return (
    <kbd className="bg-wiki-panel-2 text-wiki-parchment font-jetbrains inline-block min-w-6 rounded-sm px-1.5 py-0.5 text-center text-[11px] tracking-wide">
      {children}
    </kbd>
  );
}

export const edgeVariants = ["a", "b", "c"] as const;

export type EdgeVariant = (typeof edgeVariants)[number];

interface AmmoTileProps {
  name: string;
  icon: string;
  variant?: EdgeVariant;
}

export function AmmoTile({ name, icon, variant = "a" }: AmmoTileProps) {
  return (
    <div
      data-v={variant}
      className="edge-frame-tile flex w-[130px] flex-col items-center gap-1.5 bg-black/25 px-2 pt-3 pb-2.5 transition hover:-translate-y-0.5"
    >
      <Image
        src={icon}
        alt=""
        width={140}
        height={140}
        className="h-14 w-14 object-contain"
      />
      <span className="text-[13px] text-[#c8b8b8]">{name}</span>
    </div>
  );
}

export function CodeBlock({ children }: { children: ReactNode }) {
  return (
    <pre className="edge-brackets text-wiki-parchment font-jetbrains my-5 overflow-x-auto bg-black/40 px-4 py-3 text-[13px] leading-relaxed">
      <code>{children}</code>
    </pre>
  );
}
