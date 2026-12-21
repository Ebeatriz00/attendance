import type { Shift, Site } from '../domain/attendance.js'
import { workedMinutes } from '../domain/attendance.js'
import type { ShiftRow, SiteRow } from '../infrastructure/db/schema.js'

export const toSite = (row: SiteRow): Site => ({
  latitude: row.latitude,
  longitude: row.longitude,
  radiusMeters: row.radiusMeters,
  shiftStart: row.shiftStart,
  toleranceMinutes: row.toleranceMinutes,
})

export const toShift = (row: ShiftRow): Shift => ({
  workDate: row.workDate,
  checkInAt: row.checkInAt,
  checkOutAt: row.checkOutAt,
  lateMinutes: row.lateMinutes,
  checkInDistanceMeters: row.checkInDistanceMeters,
  checkOutDistanceMeters: row.checkOutDistanceMeters,
  reviewStatus: row.reviewStatus,
})

export const toShiftResponse = (row: ShiftRow) => ({
  id: row.id,
  workDate: row.workDate,
  checkInAt: row.checkInAt,
  checkOutAt: row.checkOutAt,
  workedMinutes: workedMinutes(row),
  lateMinutes: row.lateMinutes,
  checkInDistanceMeters: row.checkInDistanceMeters,
  checkOutDistanceMeters: row.checkOutDistanceMeters,
  reviewStatus: row.reviewStatus,
})
