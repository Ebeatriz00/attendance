import { NavLink, Outlet } from 'react-router'
import { sessionStore, useSession } from '../shared/auth/session'
import type { Role } from '../shared/auth/types'
import { Button } from '../shared/ui/Button'
import { cn } from '../shared/ui/cn'

const links: Record<Role, Array<{ to: string; label: string }>> = {
  worker: [
    { to: '/', label: 'Marcar' },
    { to: '/history', label: 'Mis jornadas' },
  ],
  supervisor: [
    { to: '/', label: 'Hoy' },
    { to: '/reviews', label: 'Por revisar' },
  ],
  admin: [
    { to: '/', label: 'Hoy' },
    { to: '/reviews', label: 'Por revisar' },
  ],
}

const roleLabels: Record<Role, string> = {
  admin: 'Administrador',
  supervisor: 'Supervisor',
  worker: 'Colaborador',
}

export function MainLayout() {
  const session = useSession()

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-6">
            <NavLink to="/" className="text-lg font-semibold text-brand-600">
              Marca
            </NavLink>
            <nav className="flex gap-1">
              {(session ? links[session.user.role] : []).map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3 py-1.5 text-sm',
                      isActive ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-100',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3 text-sm">
            {session && (
              <span className="text-slate-600">
                {session.user.fullName} · {roleLabels[session.user.role]}
              </span>
            )}
            <Button variant="ghost" onClick={sessionStore.clear}>
              Salir
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
