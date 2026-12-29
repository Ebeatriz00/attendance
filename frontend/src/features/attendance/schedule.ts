import { formatLateness, formatMinutes, parseClock } from './time'
import type { Site } from './types'

type Schedule = Pick<Site, 'shiftStart' | 'toleranceMinutes'>

export function arrivalMessage(minutes: number, { shiftStart, toleranceMinutes }: Schedule) {
  const start = parseClock(shiftStart)
  const limit = start + toleranceMinutes
  if (minutes < start) return `Tu entrada es a las ${formatMinutes(start)}`
  if (minutes <= limit) return `Llegas a tiempo si marcas hasta las ${formatMinutes(limit)}`
  return `Tardanza de ${formatLateness(minutes - limit)} si marcas ahora`
}
