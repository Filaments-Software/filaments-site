/** The in-game MAP TEST MODE overlay mappers will see. */
export function MapTestOverlay() {
  return (
    <div className="edge-brackets bg-black/45 p-5">
      <div className="font-jetbrains text-wiki-warn text-right uppercase [text-shadow:3px_3px_black]">
        <p className="text-[22px] leading-tight tracking-[1px]">
          Map Test Mode
        </p>
        <p className="text-[13px] leading-tight">
          Friends Only · Max 4 Players
        </p>
      </div>
    </div>
  );
}
