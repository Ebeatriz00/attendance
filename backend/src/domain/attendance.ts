import { DomainError } from './errors.js'
import { distanceInMeters, type Coordinates } from './geo.js'
import { parseClock, toLocal } from './localTime.js'

export const MAX_GPS_ACCURACY_METERS = 100

export type Site = Coordinates & {
  radiusMeters: number
  shiftStart: string
  toleranceMinutes: number
}

export type Position = Coordinates & { accuracyMeters: number }

export type ReviewStatus = 'not_required' | 'pending' | 'approved' | 'rejected'

export type Shift = {
  workDate: string
  checkInAt: Date
  checkOutAt: Date | null
  lateMinutes: number
  checkInDistanceMeters: number
  checkOutDistanceMeters: number | null
  reviewStatus: ReviewStatus
}

export type MarkEvaluation = { distanceMeters: number; insideZone: boolean }

export function evaluatePosition(site: Site, position: Position): MarkEvaluation {
  if (position.accuracyMeters > MAX_GPS_ACCURACY_METERS) {
    throw new DomainError(
      `Tu GPS tiene ${Math.round(position.accuracyMeters)} m de error. Sal a un lugar abierto e inténtalo de nuevo.`,
    )
  }

  const distanceMeters = distanceInMeters(site, position)
  return { distanceMeters, insideZone: distanceMeters <= site.radiusMeters }
}

export function checkIn(site: Site, position: Position, now: Date, today: Shift | null): Shift {
  if (today) {
    throw new DomainError(
      today.checkOutAt ? 'Ya completaste tu jornada de hoy.' : 'Ya marcaste tu entrada de hoy.',
    )
  }

  const { distanceMeters, insideZone } = evaluatePosition(site, position)
  const local = toLocal(now)

  return {
    workDate: local.date,
    checkInAt: now,
    checkOutAt: null,
    lateMinutes: Math.max(
      0,
      local.minutesOfDay - parseClock(site.shiftStart) - site.toleranceMinutes,
    ),
    checkInDistanceMeters: distanceMeters,
    checkOutDistanceMeters: null,
    reviewStatus: insideZone ? 'not_required' : 'pending',
  }
}

export function checkOut(site: Site, position: Position, now: Date, shift: Shift): Shift {
  if (shift.checkOutAt) throw new DomainError('Ya completaste tu jornada de hoy.')

  const { distanceMeters, insideZone } = evaluatePosition(site, position)

  return {
    ...shift,
    checkOutAt: now,
    checkOutDistanceMeters: distanceMeters,
    reviewStatus: insideZone ? shift.reviewStatus : 'pending',
  }
}

export function workedMinutes(shift: Pick<Shift, 'checkInAt' | 'checkOutAt'>): number | null {
  return shift.checkOutAt
    ? Math.round((shift.checkOutAt.getTime() - shift.checkInAt.getTime()) / 60_000)
    : null
}

export function review(shift: Shift, approve: boolean): Shift {
  if (shift.reviewStatus !== 'pending') throw new DomainError('Solo se revisan marcas pendientes.')
  return { ...shift, reviewStatus: approve ? 'approved' : 'rejected' }
}

export type DayStatus = 'absent' | 'working' | 'done'

export const dayStatus = (shift: Pick<Shift, 'checkOutAt'> | null): DayStatus =>
  !shift ? 'absent' : shift.checkOutAt ? 'done' : 'working'
