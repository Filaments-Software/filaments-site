/**
 * Per-page caution strip. It sits at the top of the content column (not above
 * the shell) so it never shifts the sidebar, and it speaks in the same edge
 * language as the rest: a tinted wash and a baked hairline instead of a border.
 */
export function WikiNotice() {
  return (
    <div role="note" className="bg-wiki-warn/[0.07]">
      <div className="flex items-center justify-center gap-2.5 px-5 py-2 sm:px-10 lg:pr-10 lg:pl-24">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="text-wiki-warn h-3.5 w-3.5 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126Z" />
          <path d="M12 15.75h.007v.008H12v-.008Z" />
        </svg>
        <p className="font-jetbrains text-wiki-warn/90 text-center text-[10px] leading-relaxed tracking-[0.16em] text-balance uppercase sm:whitespace-nowrap">
          This wiki is still under construction!!!
        </p>
      </div>
      <div className="edge-rule" aria-hidden="true" />
    </div>
  );
}
