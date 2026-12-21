import { Navigate, Outlet, useLocation } from 'react-router'
import { useSession } from '../../shared/auth/session'

export function RequireAuth() {
  const session = useSession()
  const location = useLocation()

  return session ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />
}
