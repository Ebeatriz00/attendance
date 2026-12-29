import { expect, it } from 'vitest'
import type { BoardRow } from './api'
import { filterRows, groupBySite } from './filterRows'

const row = (fullName: string, siteName: string, shift: object | null) =>
  ({ fullName, siteName, shift, status: shift ? 'working' : 'absent' }) as BoardRow

const rows = [
  row('Ausente A', 'Oficina', null),
  row('Tarde', 'Oficina', { checkInAt: '2026-12-28T13:30:00Z', lateMinutes: 20 }),
  row('Ausente B', 'Almacén', null),
  row('Lejos', 'Almacén', {
    checkInAt: '2026-12-28T12:00:00Z',
    lateMinutes: 0,
    reviewStatus: 'pending',
  }),
]
const names = (filter: Parameters<typeof filterRows>[1]) =>
  filterRows(rows, filter).map(({ fullName }) => fullName)

it('orders by arrival and leaves people without a mark at the end', () => {
  expect(names('all')).toEqual(['Lejos', 'Tarde', 'Ausente A', 'Ausente B'])
})

it('filters late, absent and pending people', () => {
  expect(names('late')).toEqual(['Tarde'])
  expect(names('absent')).toEqual(['Ausente A', 'Ausente B'])
  expect(names('pending')).toEqual(['Lejos'])
})

it('groups people by site', () => {
  expect(groupBySite(rows).map((group) => [group.siteName, group.rows.length])).toEqual([
    ['Oficina', 2],
    ['Almacén', 2],
  ])
})
