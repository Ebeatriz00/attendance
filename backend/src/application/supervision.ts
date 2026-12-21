import { and, asc, eq } from 'drizzle-orm'
import { dayStatus, review } from '../domain/attendance.js'
import { ConflictError, NotFoundError } from '../domain/errors.js'
import { toLocal } from '../domain/localTime.js'
import { shifts, users } from '../infrastructure/db/schema.js'
import type { Deps } from './deps.js'
import { toShift, toShiftResponse } from './mappers.js'

export async function todayBoard({ db, now }: Deps, siteId?: string) {
  const date = toLocal(now()).date
  const workers = await db.query.users.findMany({
    where: and(eq(users.role, 'worker'), siteId ? eq(users.siteId, siteId) : undefined),
    with: { site: true },
    orderBy: asc(users.fullName),
  })
  const todays = await db.query.shifts.findMany({ where: eq(shifts.workDate, date) })
  const byUser = new Map(todays.map((s) => [s.userId, s]))

  const rows = workers.map((worker) => {
    const shift = byUser.get(worker.id) ?? null
    return {
      userId: worker.id,
      fullName: worker.fullName,
      siteName: worker.site?.name ?? null,
      status: dayStatus(shift),
      shift: shift && toShiftResponse(shift),
    }
  })

  return {
    date,
    summary: {
      workers: rows.length,
      present: rows.filter((r) => r.status !== 'absent').length,
      late: rows.filter((r) => (r.shift?.lateMinutes ?? 0) > 0).length,
      absent: rows.filter((r) => r.status === 'absent').length,
      pendingReview: rows.filter((r) => r.shift?.reviewStatus === 'pending').length,
    },
    rows,
  }
}

export async function pendingReviews({ db }: Deps) {
  const rows = await db.query.shifts.findMany({
    where: eq(shifts.reviewStatus, 'pending'),
    with: { user: true, site: true },
    orderBy: asc(shifts.checkInAt),
  })

  return rows.map((row) => ({
    ...toShiftResponse(row),
    fullName: row.user.fullName,
    siteName: row.site.name,
    radiusMeters: row.site.radiusMeters,
  }))
}

export async function reviewShift(
  deps: Deps,
  reviewerId: string,
  shiftId: string,
  input: { approve: boolean; note?: string },
) {
  const row = await deps.db.query.shifts.findFirst({ where: eq(shifts.id, shiftId) })
  if (!row) throw new NotFoundError('Shift')

  const reviewed = review(toShift(row), input.approve)
  const [updated] = await deps.db
    .update(shifts)
    .set({
      reviewStatus: reviewed.reviewStatus,
      reviewedBy: reviewerId,
      reviewNote: input.note ?? null,
    })
    .where(and(eq(shifts.id, shiftId), eq(shifts.reviewStatus, 'pending')))
    .returning()
  if (!updated) throw new ConflictError('The shift was already reviewed.')

  return toShiftResponse(updated)
}
