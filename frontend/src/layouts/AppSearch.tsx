import { useCommands } from '../brand/useCommands'
import { roles } from '../brand/brand'
import type { User } from '../shared/auth/types'
import { CommandPalette } from '../shared/command/CommandPalette'

type AppSearchProps = { role: User['role']; open: boolean; onClose: () => void }

export function AppSearch({ role, open, onClose }: AppSearchProps) {
  const pages = roles[role].links.map(({ to, label, icon }) => ({
    id: to,
    label,
    hint: 'Página',
    icon,
    to,
  }))

  return <CommandPalette open={open} commands={[...pages, ...useCommands()]} onClose={onClose} />
}
