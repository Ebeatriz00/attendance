import { Router } from 'express'
import { z } from 'zod'
import { mark, myShifts } from '../../application/attendance.js'
import type { Deps } from '../../application/deps.js'
import { listSites } from '../../application/sites.js'
import { pendingReviews, reviewShift, todayBoard } from '../../application/supervision.js'
import { authenticate, currentUser, requireRole } from '../middleware/auth.js'
import { parse } from '../validation.js'

const positionSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  accuracyMeters: z.number().min(0),
})

const boardSchema = z.object({ siteId: z.uuid().optional() })
const reviewSchema = z.object({ approve: z.boolean(), note: z.string().trim().max(500).optional() })
const idSchema = z.object({ id: z.uuid() })

export function attendanceRoutes(deps: Deps) {
  const supervisors = requireRole('supervisor', 'admin')

  return Router()
    .use(authenticate(deps))
    .get('/sites', async (_req, res) => {
      res.json(await listSites(deps))
    })
    .post('/attendance/mark', requireRole('worker'), async (req, res) => {
      res.json(await mark(deps, currentUser(res).sub, parse(positionSchema, req.body)))
    })
    .get('/attendance/me', async (_req, res) => {
      res.json(await myShifts(deps, currentUser(res).sub))
    })
    .get('/attendance/today', supervisors, async (req, res) => {
      res.json(await todayBoard(deps, parse(boardSchema, req.query).siteId))
    })
    .get('/attendance/reviews', supervisors, async (_req, res) => {
      res.json(await pendingReviews(deps))
    })
    .post('/attendance/reviews/:id', supervisors, async (req, res) => {
      const { id } = parse(idSchema, req.params)
      res.json(await reviewShift(deps, currentUser(res).sub, id, parse(reviewSchema, req.body)))
    })
}
