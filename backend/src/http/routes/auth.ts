import { Router } from 'express'
import { z } from 'zod'
import type { Deps } from '../../application/deps.js'
import { getCurrentUser, login } from '../../application/users.js'
import { authenticate, currentUser } from '../middleware/auth.js'
import { parse } from '../validation.js'

const loginSchema = z.object({ email: z.email(), password: z.string().min(1) })

export function authRoutes(deps: Deps) {
  return Router()
    .post('/auth/login', async (req, res) => {
      res.json(await login(deps, parse(loginSchema, req.body)))
    })
    .get('/users/me', authenticate(deps), async (_req, res) => {
      res.json(await getCurrentUser(deps, currentUser(res).sub))
    })
}
