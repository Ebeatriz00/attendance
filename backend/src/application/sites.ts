import { asc } from 'drizzle-orm'
import { sites } from '../infrastructure/db/schema.js'
import type { Deps } from './deps.js'

export const listSites = ({ db }: Deps) => db.query.sites.findMany({ orderBy: asc(sites.name) })
