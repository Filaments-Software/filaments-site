interface SectionHeadProps {
  id: string;
  index: string;
  kicker: string;
  title: string;
  lede?: string;
}

export function SectionHead({
  id,
  index,
  kicker,
  title,
  lede,
}: SectionHeadProps) {
  return (
    <header className="mb-12 flex flex-col items-center text-center">
      <p className="font-jetbrains text-wiki-red-bright mb-4 text-[10.5px] tracking-[0.3em] uppercase">
        <span className="text-wiki-muted/70">{index}</span>
        <span aria-hidden="true" className="text-wiki-muted/35 mx-2.5">
          /
        </span>
        {kicker}
      </p>
      <h2
        id={id}
        className="font-special text-wiki-parchment text-[27px] leading-tight tracking-[0.5px] sm:text-[33px]"
      >
        {title}
      </h2>
      {lede ? (
        <p className="font-special text-wiki-parchment/70 mt-6 max-w-[58ch] text-[15.5px] leading-[1.7]">
          {lede}
        </p>
      ) : null}
    </header>
  );
}
