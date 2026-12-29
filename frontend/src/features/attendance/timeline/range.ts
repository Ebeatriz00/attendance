import { minutesOfDay, parseClock } from '../time'
import type { Shift, Site } from '../types'

export type DayRange = { start: number; end: number }

const HOUR = 60
const DAY = 24 * HOUR
const USUAL_SHIFT = 9 * HOUR

export const shiftMinutes = (shift: Shift, now: Date | null) => {
  const start = minutesOfDay(shift.checkInAt)
  if (shift.workedMinutes !== null) return { start, end: start + shift.workedMinutes }
  return { start, end: now ? Math.max(start, minutesOfDay(now)) : start }
}

export function dayRange(
  shifts: Shift[],
  schedules: Array<Pick<Site, 'shiftStart'>>,
  now: Date | null,
): DayRange {
  const spans = shifts.map((shift) => shiftMinutes(shift, now))
  const starts = schedules.map(({ shiftStart }) => parseClock(shiftStart))
  const earliest = Math.min(...spans.map(({ start }) => start), ...starts)
  const latest = Math.max(
    ...spans.map(({ end }) => end),
    ...starts.map((start) => start + USUAL_SHIFT),
    now ? minutesOfDay(now) : 0,
  )
  return {
    start: Math.max(0, Math.floor((earliest - HOUR / 2) / HOUR) * HOUR),
    end: Math.min(DAY, Math.ceil((latest + HOUR / 2) / HOUR) * HOUR),
  }
}

export const percentAt = ({ start, end }: DayRange, minutes: number) =>
  Math.min(100, Math.max(0, ((minutes - start) / (end - start)) * 100))

export const hoursIn = ({ start, end }: DayRange, step: number) =>
  Array.from(
    { length: Math.floor((end - start) / (step * HOUR)) + 1 },
    (_, index) => start + index * step * HOUR,
  )
