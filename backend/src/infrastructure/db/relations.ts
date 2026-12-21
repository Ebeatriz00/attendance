import { relations } from 'drizzle-orm'
import { shifts, sites, users } from './schema.js'

export const userRelations = relations(users, ({ one }) => ({
  site: one(sites, { fields: [users.siteId], references: [sites.id] }),
}))

export const shiftRelations = relations(shifts, ({ one }) => ({
  user: one(users, { fields: [shifts.userId], references: [users.id] }),
  site: one(sites, { fields: [shifts.siteId], references: [sites.id] }),
}))
