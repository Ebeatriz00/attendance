import { UserRound } from 'lucide-react'
import { dayStatusLabels } from '../features/supervision/labels'
import { useBoard } from '../features/supervision/api'
import { useSession } from '../shared/auth/session'
import type { Command } from '../shared/command/filterCommands'

export const useCommands = (): Command[] => {
  const supervises = useSession()?.user.role !== 'worker'
  const board = useBoard('', supervises)

  return (board.data?.rows ?? []).map(({ userId, fullName, siteName, status }) => ({
    id: userId,
    label: fullName,
    hint: `${siteName ?? 'Sin sede'}, ${dayStatusLabels[status].toLowerCase()}`,
    icon: UserRound,
    to: `/?person=${userId}`,
  }))
}
