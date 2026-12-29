import { NavLink } from 'react-router'
import { roles } from '../brand/brand'
import type { User } from '../shared/auth/types'
import { cn } from '../shared/ui/cn'

type NavItemsProps = {
  role: User['role']
  itemClass: string
  activeClass: string
  inactiveClass: string
}

export function NavItems({ role, itemClass, activeClass, inactiveClass }: NavItemsProps) {
  return roles[role].links.map(({ to, label, icon: Icon }) => (
    <NavLink
      key={to}
      to={to}
      end={to === '/'}
      className={({ isActive }) => cn(itemClass, isActive ? activeClass : inactiveClass)}
    >
      <Icon className="size-5 shrink-0" aria-hidden />
      {label}
    </NavLink>
  ))
}
