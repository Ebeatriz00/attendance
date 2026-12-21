import { sql } from 'drizzle-orm'
import {
  date,
  doublePrecision,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  time,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core'

export const roleEnum = pgEnum('role', ['admin', 'supervisor', 'worker'])
export const reviewStatusEnum = pgEnum('review_status', [
  'not_required',
  'pending',
  'approved',
  'rejected',
])

export const sites = pgTable('sites', {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull().unique(),
  address: text().notNull(),
  latitude: doublePrecision().notNull(),
  longitude: doublePrecision().notNull(),
  radiusMeters: integer().notNull(),
  shiftStart: time().notNull(),
  toleranceMinutes: integer().notNull(),
})

export const users = pgTable('users', {
  id: uuid().primaryKey().defaultRandom(),
  email: text().notNull().unique(),
  fullName: text().notNull(),
  role: roleEnum().notNull(),
  passwordHash: text().notNull(),
  siteId: uuid().references(() => sites.id),
})

export const shifts = pgTable(
  'shifts',
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid()
      .notNull()
      .references(() => users.id),
    siteId: uuid()
      .notNull()
      .references(() => sites.id),
    workDate: date({ mode: 'string' }).notNull(),
    checkInAt: timestamp({ withTimezone: true }).notNull(),
    checkInLatitude: doublePrecision().notNull(),
    checkInLongitude: doublePrecision().notNull(),
    checkInDistanceMeters: integer().notNull(),
    checkOutAt: timestamp({ withTimezone: true }),
    checkOutLatitude: doublePrecision(),
    checkOutLongitude: doublePrecision(),
    checkOutDistanceMeters: integer(),
    lateMinutes: integer().notNull(),
    reviewStatus: reviewStatusEnum().notNull(),
    reviewedBy: uuid().references(() => users.id),
    reviewNote: text(),
  },
  (table) => [
    uniqueIndex().on(table.userId, table.workDate),
    index().on(table.siteId, table.workDate),
    index()
      .on(table.reviewStatus)
      .where(sql`${table.reviewStatus} = 'pending'`),
  ],
)

export type Role = (typeof roleEnum.enumValues)[number]
export type ShiftRow = typeof shifts.$inferSelect
export type SiteRow = typeof sites.$inferSelect
