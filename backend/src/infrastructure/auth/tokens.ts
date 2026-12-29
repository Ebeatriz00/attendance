import { jwtVerify, SignJWT } from 'jose'
import { z } from 'zod'
import { UnauthorizedError } from '../../domain/errors.js'

const ISSUER = 'attendance-api'
const AUDIENCE = 'attendance-web'
const LIFETIME_SECONDS = 60 * 60

const claims = z.object({ sub: z.uuid(), role: z.enum(['admin', 'supervisor', 'worker']) })

export type TokenClaims = z.infer<typeof claims>

export function createTokenService(secret: string) {
  const key = new TextEncoder().encode(secret)

  return {
    async issue({ sub, role }: TokenClaims, now: Date) {
      const expiresAt = new Date(now.getTime() + LIFETIME_SECONDS * 1000)
      const value = await new SignJWT({ role })
        .setProtectedHeader({ alg: 'HS256' })
        .setSubject(sub)
        .setIssuer(ISSUER)
        .setAudience(AUDIENCE)
        .setIssuedAt(now)
        .setExpirationTime(expiresAt)
        .sign(key)
      return { value, expiresAt }
    },

    async verify(token: string, now: Date): Promise<TokenClaims> {
      try {
        const { payload } = await jwtVerify(token, key, {
          issuer: ISSUER,
          audience: AUDIENCE,
          currentDate: now,
        })
        return claims.parse(payload)
      } catch {
        throw new UnauthorizedError('Tu sesión venció. Vuelve a entrar.')
      }
    },
  }
}

export type TokenService = ReturnType<typeof createTokenService>
