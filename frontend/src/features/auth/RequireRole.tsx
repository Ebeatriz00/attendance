import { Navigate, Outlet } from 'react-router'
import { useSession } from '../../shared/auth/session'
import type { Role } from '../../shared/auth/types'

export function RequireRole({ roles }: { roles: Role[] }) {
  const session = useSession()
  return session && roles.includes(session.user.role) ? <Outlet /> : <Navigate to="/" replace />
}
