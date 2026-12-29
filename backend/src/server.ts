import express from 'express'
import { loadConfig } from './config.js'
import { createApp } from './http/app.js'
import { createTokenService } from './infrastructure/auth/tokens.js'
import { createDatabase } from './infrastructure/db/client.js'
import { seed } from './infrastructure/db/seed.js'

const config = loadConfig()
const database = createDatabase(config.databaseUrl)
const now = () => new Date()

await database.migrate()
await seed(database.db, now())

const app = createApp(
  { db: database.db, tokens: createTokenService(config.jwtSecret), now },
  config.corsOrigins,
)

express()
  .post('/api/auth/login', async (_req, _res, next) => {
    await seed(database.db, now()).catch(console.error)
    next()
  })
  .use(app)
  .listen(config.port, () => {
    console.log(`Attendance API listening on port ${config.port}`)
  })
