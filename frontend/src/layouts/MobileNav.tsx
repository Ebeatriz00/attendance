import { LogOut, Search } from 'lucide-react'
import { brand, roles } from '../brand/brand'
import { Logo } from '../brand/Logo'
import { sessionStore } from '../shared/auth/session'
import type { User } from '../shared/auth/types'
import { NavItems } from './NavItems'

export function MobileHeader({ user, onSearch }: { user: User; onSearch: () => void }) {
  return (
    <header className="flex items-center gap-3 bg-nav px-4 py-3 text-nav-ink lg:hidden">
      <Logo className="size-8" />
      <div className="flex-1 leading-tight">
        <p className="font-bold">{brand.name}</p>
        <p className="text-xs text-nav-ink">{roles[user.role].label}</p>
      </div>
      <button
        aria-label="Buscar"
        className="grid size-11 place-items-center rounded-control outline-nav-ink"
        onClick={onSearch}
      >
        <Search className="size-5" aria-hidden />
      </button>
      <button
        aria-label="Cambiar rol"
        className="grid size-11 place-items-center rounded-control outline-nav-ink"
        onClick={sessionStore.clear}
      >
        <LogOut className="size-5" aria-hidden />
      </button>
    </header>
  )
}

export function BottomNav({ user }: { user: User }) {
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-20 flex h-16 border-t border-line bg-surface lg:hidden"
    >
      <NavItems
        role={user.role}
        itemClass="flex flex-1 flex-col items-center justify-center gap-1 text-xs font-medium -outline-offset-2"
        activeClass="text-accent-600 shadow-[inset_0_3px_0_var(--color-accent-600)]"
        inactiveClass="text-muted"
      />
    </nav>
  )
}
