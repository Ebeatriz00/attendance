import { eq } from 'drizzle-orm'
import { NotFoundError, UnauthorizedError } from '../domain/errors.js'
import { verifyPassword } from '../infrastructure/auth/password.js'
import { users } from '../infrastructure/db/schema.js'
import type { Deps } from './deps.js'

export async function findUser({ db }: Deps, where: { id: string } | { email: string }) {
  return db.query.users.findFirst({
    where:
      'id' in where ? eq(users.id, where.id) : eq(users.email, where.email.trim().toLowerCase()),
    with: { site: true },
  })
}

type UserWithSite = NonNullable<Awaited<ReturnType<typeof findUser>>>

const toUserResponse = (user: UserWithSite) => ({
  id: user.id,
  email: user.email,
  fullName: user.fullName,
  role: user.role,
  site: user.site && {
    id: user.site.id,
    name: user.site.name,
    radiusMeters: user.site.radiusMeters,
    latitude: user.site.latitude,
    longitude: user.site.longitude,
  },
})

export async function login(deps: Deps, input: { email: string; password: string }) {
  const user = await findUser(deps, { email: input.email })
  if (!user || !(await verifyPassword(input.password, user.passwordHash))) {
    throw new UnauthorizedError('Correo o contraseña incorrectos.')
  }

  const token = await deps.tokens.issue({ sub: user.id, role: user.role }, deps.now())
  return {
    accessToken: token.value,
    expiresAt: token.expiresAt.toISOString(),
    user: toUserResponse(user),
  }
}

export async function getCurrentUser(deps: Deps, userId: string) {
  const user = await findUser(deps, { id: userId })
  if (!user) throw new NotFoundError('el usuario')
  return toUserResponse(user)
}
