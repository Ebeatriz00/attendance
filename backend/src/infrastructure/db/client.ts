import { drizzle } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import { fileURLToPath } from 'node:url'
import pg from 'pg'
import * as relations from './relations.js'
import * as tables from './schema.js'

export type Database = ReturnType<typeof createDatabase>['db']

const migrationsFolder = fileURLToPath(new URL('../../../drizzle', import.meta.url))

export function createDatabase(connectionString: string) {
  const pool = new pg.Pool({ connectionString })
  const db = drizzle({ client: pool, schema: { ...tables, ...relations }, casing: 'snake_case' })
  return { db, pool, migrate: () => migrate(db, { migrationsFolder }) }
}
