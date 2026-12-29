import { CalendarDays, MapPinCheck, MapPinned, UsersRound, type LucideIcon } from 'lucide-react'
import type { User } from '../shared/auth/types'

type RoleProfile = {
  label: string
  summary: string
  email: string
  links: Array<{ to: string; label: string; icon: LucideIcon }>
}

const supervisorLinks = [
  { to: '/', label: 'Hoy', icon: UsersRound },
  { to: '/reviews', label: 'Por revisar', icon: MapPinned },
]

export const brand = {
  name: 'Marca',
  headline: 'Quién llegó, a qué hora y desde dónde',
  description:
    'Control de asistencia con ubicación: marca desde el celular y el supervisor ve la jornada en vivo.',
}

export const roles: Record<User['role'], RoleProfile> = {
  worker: {
    label: 'Colaborador',
    summary: 'Marca entrada y salida, y ve sus jornadas',
    email: 'user@demo.com',
    links: [
      { to: '/', label: 'Marcar', icon: MapPinCheck },
      { to: '/history', label: 'Mis jornadas', icon: CalendarDays },
    ],
  },
  supervisor: {
    label: 'Supervisor',
    summary: 'Ve al equipo en vivo y revisa marcas fuera de zona',
    email: 'approver@demo.com',
    links: supervisorLinks,
  },
  admin: {
    label: 'Administrador',
    summary: 'Mismo acceso que el supervisor',
    email: 'admin@demo.com',
    links: supervisorLinks,
  },
}
