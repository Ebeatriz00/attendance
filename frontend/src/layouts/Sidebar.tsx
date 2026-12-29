import { LogOut, Search } from 'lucide-react'
import { roles } from '../brand/brand'
import { Logo } from '../brand/Logo'
import { sessionStore } from '../shared/auth/session'
import type { User } from '../shared/auth/types'
import { NavItems } from './NavItems'

const item =
  'flex w-full flex-col items-center gap-1 rounded-control px-1 py-2.5 text-[0.6875rem] font-medium outline-nav-ink transition-colors'

export function Sidebar({ user, onSearch }: { user: User; onSearch: () => void }) {
  return (
    <aside className="sticky top-0 hidden h-dvh w-24 shrink-0 flex-col items-center bg-nav px-2 py-4 text-nav-ink lg:flex">
      <Logo className="size-10" />
      <button
        className={`${item} mt-6 hover:bg-nav-ink/15`}
        aria-keyshortcuts="Control+K"
        onClick={onSearch}
      >
        <Search className="size-5" aria-hidden />
        Ctrl K
      </button>
      <nav aria-label="Principal" className="mt-1 flex w-full flex-col gap-1">
        <NavItems
          role={user.role}
          itemClass={item}
          activeClass="bg-surface text-nav"
          inactiveClass="hover:bg-nav-ink/15"
        />
      </nav>
      <div className="mt-auto w-full text-center text-[0.6875rem] leading-tight">
        <p className="font-semibold">{user.fullName}</p>
        <p className="mt-0.5">{roles[user.role].label}</p>
        <button className={`${item} mt-2 hover:bg-nav-ink/15`} onClick={sessionStore.clear}>
          <LogOut className="size-5" aria-hidden />
          Cambiar rol
        </button>
      </div>
    </aside>
  )
}
