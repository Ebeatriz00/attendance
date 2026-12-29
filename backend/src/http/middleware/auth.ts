import type { RequestHandler, Response } from 'express'
import { UnauthorizedError } from '../../domain/errors.js'
import type { Deps } from '../../application/deps.js'
import type { TokenClaims } from '../../infrastructure/auth/tokens.js'
import type { Role } from '../../infrastructure/db/schema.js'

export const authenticate =
  ({ tokens, now }: Pick<Deps, 'tokens' | 'now'>): RequestHandler =>
  async (req, res, next) => {
    const token = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1]
    if (!token) throw new UnauthorizedError('Inicia sesión para continuar.')
    res.locals.user = await tokens.verify(token, now())
    next()
  }

export const requireRole =
  (...roles: Role[]): RequestHandler =>
  (_req, res, next) => {
    if (!roles.includes(currentUser(res).role)) {
      res
        .status(403)
        .type('application/problem+json')
        .json({ status: 403, title: 'No tienes permiso para esta acción' })
      return
    }
    next()
  }

export const currentUser = (res: Response): TokenClaims => res.locals.user
