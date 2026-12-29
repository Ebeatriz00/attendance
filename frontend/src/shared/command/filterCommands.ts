import type { LucideIcon } from 'lucide-react'

export type Command = { id: string; label: string; hint?: string; icon: LucideIcon; to: string }

const MAX_RESULTS = 8

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export const filterCommands = (commands: Command[], search: string) => {
  const words = normalize(search).split(/\s+/)
  return commands
    .filter((command) => {
      const text = normalize(`${command.label} ${command.hint ?? ''}`)
      return words.every((word) => text.includes(word))
    })
    .slice(0, MAX_RESULTS)
}
