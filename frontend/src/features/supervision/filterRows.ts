import type { BoardRow } from './api'

export type BoardFilter = 'all' | 'late' | 'absent' | 'pending'

const matches: Record<BoardFilter, (row: BoardRow) => boolean> = {
  all: () => true,
  late: ({ shift }) => (shift?.lateMinutes ?? 0) > 0,
  absent: ({ status }) => status === 'absent',
  pending: ({ shift }) => shift?.reviewStatus === 'pending',
}

const arrival = ({ shift }: BoardRow) => (shift ? Date.parse(shift.checkInAt) : Infinity)

export const filterRows = (rows: BoardRow[], filter: BoardFilter) =>
  rows
    .filter(matches[filter])
    .sort((a, b) => (arrival(a) === arrival(b) ? 0 : arrival(a) - arrival(b)))

export const groupBySite = (rows: BoardRow[]) =>
  [...new Set(rows.map(({ siteName }) => siteName))].map((siteName) => ({
    siteName,
    rows: rows.filter((row) => row.siteName === siteName),
  }))
