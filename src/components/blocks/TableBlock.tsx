import { TableBlock as TableBlockType } from '@/lib/types/blocks';

interface TableBlockProps {
  block: TableBlockType;
}

export function TableBlock({ block }: TableBlockProps) {
  return (
    <figure className="my-6 overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {block.headers.map((header, index) => (
              <th
                key={index}
                className="text-left px-[var(--table-cell-padding-x)] py-[var(--table-cell-padding-y)]
                          bg-[var(--table-header-background)] border-b border-[var(--table-border-color)]
                          font-semibold text-sm"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => (
            <tr 
              key={rowIndex}
              className={rowIndex % 2 === 1 ? 'bg-[var(--table-row-stripe)]' : ''}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-[var(--table-cell-padding-x)] py-[var(--table-cell-padding-y)]
                            border-b border-[var(--color-border-muted)] text-sm"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {block.caption && (
        <figcaption className="mt-2 text-[var(--text-caption)] text-[var(--caption-color)] text-center">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}
