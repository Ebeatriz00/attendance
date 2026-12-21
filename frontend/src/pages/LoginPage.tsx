import { Navigate, useLocation, useNavigate } from 'react-router'
import { DemoUsers } from '../features/auth/DemoUsers'
import { LoginForm } from '../features/auth/LoginForm'
import { useSession } from '../shared/auth/session'
import { Card } from '../shared/ui/Card'

export function LoginPage() {
  const session = useSession()
  const navigate = useNavigate()
  const from = useLocation().state?.from?.pathname ?? '/'

  if (session) return <Navigate to={from} replace />

  return (
    <div className="flex min-h-[calc(100vh-2rem)] items-center justify-center px-4">
      <Card className="flex w-full max-w-sm flex-col gap-6">
        <h1 className="text-xl font-semibold">Iniciar sesión</h1>
        <LoginForm onSuccess={() => navigate(from, { replace: true })} />
        <DemoUsers />
      </Card>
    </div>
  )
}
