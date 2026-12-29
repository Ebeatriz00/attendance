import { Outlet } from 'react-router'
import { useSession } from '../shared/auth/session'
import { useCommandPalette } from '../shared/command/useCommandPalette'
import { AppSearch } from './AppSearch'
import { BottomNav, MobileHeader } from './MobileNav'
import { Sidebar } from './Sidebar'

export function MainLayout() {
  const user = useSession()?.user
  const search = useCommandPalette()
  if (!user) return null

  return (
    <div className="min-h-dvh lg:flex">
      <Sidebar user={user} onSearch={search.show} />
      <MobileHeader user={user} onSearch={search.show} />
      <main className="min-w-0 flex-1 px-4 pt-5 pb-24 lg:px-8 lg:py-7">
        <div className="mx-auto max-w-[90rem]">
          <Outlet />
        </div>
      </main>
      <BottomNav user={user} />
      <AppSearch role={user.role} open={search.open} onClose={search.hide} />
    </div>
  )
}
