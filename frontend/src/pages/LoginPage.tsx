import { Navigate, useLocation, useNavigate } from 'react-router'
import { brand } from '../brand/brand'
import { Logo } from '../brand/Logo'
import { Showcase } from '../brand/Showcase'
import { DemoUsers } from '../features/auth/DemoUsers'
import { LoginForm } from '../features/auth/LoginForm'
import { useSession } from '../shared/auth/session'

export function LoginPage() {
  const session = useSession()
  const navigate = useNavigate()
  const from = useLocation().state?.from?.pathname ?? '/'
  const enter = () => navigate(from, { replace: true })

  if (session) return <Navigate to={from} replace />

  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.15fr_1fr]">
      <header className="flex flex-col justify-between gap-8 overflow-hidden lg:min-h-dvh bg-nav px-6 py-6 text-nav-ink lg:p-12">
        <p className="flex items-center gap-3 text-lg font-bold">
          <Logo className="size-9" />
          {brand.name}
        </p>
        <Showcase />
        <div className="max-w-xl">
          <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-balance lg:text-6xl">
            {brand.headline}
          </h1>
          <p className="mt-4 max-w-md text-nav-ink lg:text-lg">{brand.description}</p>
        </div>
      </header>
      <main className="flex items-center justify-center px-6 py-10">
        <div className="flex w-full max-w-md flex-col gap-6">
          <div>
            <h2 className="text-2xl font-bold">Elige con qué rol entrar</h2>
            <p className="mt-1 text-sm text-muted">
              Es una demo con datos ficticios. Cada rol ve y puede hacer cosas distintas.
            </p>
          </div>
          <DemoUsers onSuccess={enter} />
          <details>
            <summary className="w-fit text-sm font-medium text-accent-600">
              Entrar con correo y contraseña
            </summary>
            <div className="mt-4">
              <LoginForm onSuccess={enter} />
            </div>
          </details>
        </div>
      </main>
    </div>
  )
}
