import { randomUUID } from 'node:crypto'
import pg from 'pg'
import request from 'supertest'
import { createApp } from '../../src/http/app.js'
import { createTokenService } from '../../src/infrastructure/auth/tokens.js'
import { createDatabase } from '../../src/infrastructure/db/client.js'
import { DEMO_PASSWORD, seed } from '../../src/infrastructure/db/seed.js'

const adminUrl =
  process.env.TEST_DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/postgres'

export async function createTestApp(start: Date) {
  const name = `attendance_tests_${randomUUID().replaceAll('-', '')}`
  const admin = new pg.Client({ connectionString: adminUrl })
  await admin.connect()
  await admin.query(`CREATE DATABASE ${name}`)

  const url = new URL(adminUrl)
  url.pathname = `/${name}`
  const database = createDatabase(url.toString())
  const clock = { now: start }
  await database.migrate()
  await seed(database.db, clock.now)

  const app = createApp(
    {
      db: database.db,
      tokens: createTokenService('testing-secret-0123456789-0123456789'),
      now: () => clock.now,
    },
    [],
  )
  const api = request(app)

  return {
    api,
    clock,
    async tokenFor(email: string) {
      const response = await api
        .post('/api/auth/login')
        .send({ email, password: DEMO_PASSWORD })
        .expect(200)
      return `Bearer ${response.body.accessToken}`
    },
    seedAgain: (now: Date) => seed(database.db, now),
    demoShifts: async () =>
      (await database.db.query.shifts.findMany({ with: { user: true } })).filter(({ user }) =>
        user.email.startsWith('worker'),
      ),
    async close() {
      await database.pool.end()
      await admin.query(`DROP DATABASE ${name}`)
      await admin.end()
    },
  }
}
