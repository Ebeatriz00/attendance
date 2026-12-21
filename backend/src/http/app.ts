import express from 'express'
import type { Deps } from '../application/deps.js'
import { cors } from './middleware/cors.js'
import { errorHandler } from './middleware/errorHandler.js'
import { attendanceRoutes } from './routes/attendance.js'
import { authRoutes } from './routes/auth.js'

export function createApp(deps: Deps, corsOrigins: string[]) {
  return express()
    .disable('x-powered-by')
    .use(cors(corsOrigins))
    .use(express.json({ limit: '10kb' }))
    .get('/health', (_req, res) => {
      res.json({ status: 'ok' })
    })
    .use('/api', authRoutes(deps))
    .use('/api', attendanceRoutes(deps))
    .use(errorHandler)
}
