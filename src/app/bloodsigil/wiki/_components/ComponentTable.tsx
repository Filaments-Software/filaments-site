export interface ComponentTableRow {
  name: string;
  description: string;
  requirement?: string;
}

interface ComponentTableProps {
  caption: string;
  rows: ComponentTableRow[];
}

export function ComponentTable({ caption, rows }: ComponentTableProps) {
  const hasRequirement = rows.some((row) => row.requirement !== undefined);

  return (
    <>
      {/* Phones: a 208px name column would leave the purpose column unreadable. */}
      <div className="md:hidden">
        <h4 className="sr-only">{caption}</h4>
        <ul className="space-y-5">
          {rows.map((row) => (
            <li key={row.name}>
              <p className="text-wiki-parchment font-jetbrains text-[12.5px] break-words">
                {row.name}
              </p>
              <div
                aria-hidden="true"
                className="edge-rule edge-rule--thin mt-2"
              />
              {row.requirement ? (
                <span className="edge-tag bg-wiki-red/10 text-wiki-gold font-jetbrains mt-2 inline-block rounded-sm px-2 pt-0.5 pb-1.5 text-[11px]">
                  {row.requirement}
                </span>
              ) : null}
              <p className="text-wiki-body mt-2 text-[13.5px] leading-relaxed">
                {row.description}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="hidden max-w-[72ch] overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="edge-row edge-row--head">
              <th
                scope="col"
                className="text-wiki-gold font-jetbrains py-2 pr-4 text-[11px] font-normal tracking-[0.18em] uppercase"
              >
                Component
              </th>
              {hasRequirement ? (
                <th
                  scope="col"
                  className="text-wiki-gold font-jetbrains py-2 pr-4 text-[11px] font-normal tracking-[0.18em] uppercase"
                >
                  Requirement
                </th>
              ) : null}
              <th
                scope="col"
                className="text-wiki-gold font-jetbrains py-2 text-[11px] font-normal tracking-[0.18em] uppercase"
              >
                Purpose
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name} className="edge-row align-top">
                <th
                  scope="row"
                  className="text-wiki-parchment font-jetbrains w-52 py-3 pr-4 text-left align-top text-[12px] font-normal break-words"
                >
                  {row.name}
                </th>
                {hasRequirement ? (
                  <td className="py-3 pr-4 align-top">
                    <span className="edge-tag bg-wiki-red/10 text-wiki-gold font-jetbrains inline-block rounded-sm px-2 pt-0.5 pb-1.5 text-[11px] whitespace-nowrap">
                      {row.requirement ?? "—"}
                    </span>
                  </td>
                ) : null}
                <td className="text-wiki-body py-3 align-top text-[14px] leading-relaxed">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
