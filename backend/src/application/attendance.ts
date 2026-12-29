import { and, desc, eq, isNull } from 'drizzle-orm'
import { checkIn, checkOut, type Position } from '../domain/attendance.js'
import { ConflictError, DomainError, NotFoundError } from '../domain/errors.js'
import { toLocal } from '../domain/localTime.js'
import { shifts } from '../infrastructure/db/schema.js'
import type { Deps } from './deps.js'
import { toShift, toShiftResponse, toSite } from './mappers.js'
import { findUser } from './users.js'

const HISTORY_LIMIT = 30

export async function mark(deps: Deps, userId: string, position: Position) {
  const user = await findUser(deps, { id: userId })
  if (!user) throw new NotFoundError('el usuario')
  if (!user.site) throw new DomainError('No tienes una sede asignada.')

  const now = deps.now()
  const site = toSite(user.site)
  const today = await deps.db.query.shifts.findFirst({
    where: and(eq(shifts.userId, userId), eq(shifts.workDate, toLocal(now).date)),
  })

  if (!today) {
    const shift = checkIn(site, position, now, null)
    const [row] = await deps.db
      .insert(shifts)
      .values({
        ...shift,
        userId,
        siteId: user.site.id,
        checkInLatitude: position.latitude,
        checkInLongitude: position.longitude,
      })
      .returning()
    return { action: 'check_in' as const, shift: toShiftResponse(row) }
  }

  const shift = checkOut(site, position, now, toShift(today))
  const [row] = await deps.db
    .update(shifts)
    .set({ ...shift, checkOutLatitude: position.latitude, checkOutLongitude: position.longitude })
    .where(and(eq(shifts.id, today.id), isNull(shifts.checkOutAt)))
    .returning()
  if (!row) throw new ConflictError('La jornada ya se cerró desde otra solicitud.')

  return { action: 'check_out' as const, shift: toShiftResponse(row) }
}

export async function myShifts({ db }: Deps, userId: string) {
  const rows = await db.query.shifts.findMany({
    where: eq(shifts.userId, userId),
    orderBy: desc(shifts.workDate),
    limit: HISTORY_LIMIT,
  })
  return rows.map(toShiftResponse)
}
