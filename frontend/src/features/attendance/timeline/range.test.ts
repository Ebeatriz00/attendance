import { expect, it } from 'vitest'
import type { Shift } from '../types'
import { dayRange, hoursIn, percentAt, shiftMinutes } from './range'

const shift = (checkInAt: string, workedMinutes: number | null) =>
  ({ checkInAt, workedMinutes }) as Shift
const noon = new Date('2026-12-28T12:00:00-05:00')

it('measures finished and running shifts in Lima time', () => {
  expect(shiftMinutes(shift('2026-12-28T13:05:00Z', 540), noon)).toEqual({ start: 485, end: 1025 })
  expect(shiftMinutes(shift('2026-12-28T13:05:00Z', null), noon)).toEqual({ start: 485, end: 720 })
})

it('covers schedules and shifts in whole hours within the day', () => {
  expect(dayRange([], [{ shiftStart: '08:00' }], null)).toEqual({ start: 420, end: 1080 })
  expect(dayRange([shift('2026-12-29T01:00:00Z', 600)], [{ shiftStart: '07:00' }], null)).toEqual({
    start: 360,
    end: 1440,
  })
})

it('places minutes and hour marks along the range', () => {
  const range = { start: 420, end: 1020 }

  expect([300, 420, 720, 1200].map((minutes) => percentAt(range, minutes))).toEqual([0, 0, 50, 100])
  expect(hoursIn(range, 4)).toEqual([420, 660, 900])
})
