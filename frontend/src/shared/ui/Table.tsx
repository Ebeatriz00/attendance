import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from './cn'

export type Column<T> = {
  header: string
  cell: (row: T) => ReactNode
  align?: 'left' | 'right'
}

type TableProps<T> = {
  caption: string
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  rowHref?: (row: T) => string
  empty?: ReactNode
}

const alignment = (align?: 'left' | 'right') =>
  align === 'right' ? 'whitespace-nowrap sm:text-right tabular-nums' : 'sm:text-left'

export function Table<T>({
  caption,
  columns,
  rows,
  rowKey,
  rowHref,
  empty = 'Sin registros',
}: TableProps<T>) {
  if (rows.length === 0) return empty

  const content = (column: Column<T>, index: number, row: T) =>
    rowHref && index === 0 ? (
      <Link to={rowHref(row)} className="after:absolute after:inset-0">
        {column.cell(row)}
      </Link>
    ) : (
      column.cell(row)
    )

  return (
    <div className="overflow-x-auto rounded-panel border border-line bg-surface">
      <table role="table" className="block w-full text-sm sm:table">
        <caption className="sr-only">{caption}</caption>
        <thead
          role="rowgroup"
          className="hidden border-b border-line text-muted sm:table-header-group"
        >
          <tr role="row">
            {columns.map((column) => (
              <th
                key={column.header}
                role="columnheader"
                className={cn('px-4 py-3 align-bottom font-medium', alignment(column.align))}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-line sm:table-row-group">
          {rows.map((row) => (
            <tr
              key={rowKey(row)}
              role="row"
              className={cn(
                'relative block px-4 py-3 sm:table-row',
                rowHref && 'transition-colors hover:bg-accent-50',
              )}
            >
              {columns.map((column, index) => (
                <td
                  key={column.header}
                  role="cell"
                  className={cn(
                    'flex items-baseline justify-between gap-4 py-1 text-right sm:table-cell sm:px-4 sm:py-3.5',
                    alignment(column.align),
                  )}
                >
                  <span
                    aria-hidden
                    className={cn('text-left text-muted sm:hidden', index === 0 && 'hidden')}
                  >
                    {column.header}
                  </span>
                  <span className={cn(index === 0 && 'max-sm:text-base max-sm:font-semibold')}>
                    {content(column, index, row)}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
